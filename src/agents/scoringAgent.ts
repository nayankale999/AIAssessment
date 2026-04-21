import { AgentContext, AgentResult } from "./types";
import { generateObject } from "ai";
import { openai } from "@ai-sdk/openai";
import { z } from "zod";
import { ASSESSMENT_DOMAINS } from "@/config/questionnaire";

interface PayloadScore {
  questionId: string;
  domainId: string;
  rawScore: number;       // 0, 25, 50, 75, 100
  confidence: "DOCUMENTED" | "PARTIAL" | "SELF_REPORTED";
}

export function getMaturityBand(score: number): "NASCENT" | "EMERGING" | "OPERATIONAL" | "SCALED" | "LEADING" {
  if (score < 25) return "NASCENT";
  if (score < 50) return "EMERGING";
  if (score < 70) return "OPERATIONAL";
  if (score < 85) return "SCALED";
  return "LEADING";
}

/**
 * Calculates maturity bands based on deterministic rules and applies smart LLM qualitative adjustments
 */
export async function runScoringAgent(context: AgentContext, payload: { answers: PayloadScore[] }): Promise<AgentResult> {
  const { answers } = payload;
  
  if (!answers || answers.length === 0) {
    return { status: "error", message: "Cannot score an empty assessment." };
  }

  // 1. Calculate Deterministic Domain Averages
  const domainTotals: Record<string, { sum: number; count: number }> = {};
  
  for (const answer of answers) {
    if (!domainTotals[answer.domainId]) {
      domainTotals[answer.domainId] = { sum: 0, count: 0 };
    }
    domainTotals[answer.domainId].sum += answer.rawScore;
    domainTotals[answer.domainId].count += 1;
  }

  const domainScores: Record<string, number> = {};
  let overallDeterministicScore = 0;

  for (const domain of ASSESSMENT_DOMAINS) {
    const rawData = domainTotals[domain.id];
    let domainScore = 0;
    
    if (rawData && rawData.count > 0) {
      domainScore = rawData.sum / rawData.count;
    }
    
    domainScores[domain.id] = domainScore;
    overallDeterministicScore += domainScore * domain.weight;
  }

  // 2. Apply Hard Gating Rule
  // "If Data foundations or Risk, security, and responsible AI scores below 40, overall band cannot exceed Operational"
  const isGatedByDataOrRisk = (domainScores["data"] < 40) || (domainScores["risk"] < 40);

  // 3. Let LLM review Evidence Confidence and generate Rationale + overriding decisions
  try {
    const { object } = await generateObject({
      model: openai("gpt-4o"),
      schema: z.object({
        overallScoreOverrideDecision: z.number().min(0).max(100),
        overrideMaturityBand: z.enum(["NASCENT", "EMERGING", "OPERATIONAL", "SCALED", "LEADING"]),
        confidencePenaltyApplied: z.boolean().describe("True if LLM lowered score due to lack of evidence confidence"),
        rationale: z.string().describe("Explanation for leadership consumer, detailing strengths and justification for scores/penalties."),
        redFlags: z.array(z.string()).describe("List of critical capability gaps, particularly if Data or Risk are nascent.")
      }),
      system: `You are the Scoring Agent. Your job is to review the deterministic scoring out of 100 and apply intelligence based on evidence confidence.
      
      Deterministic score: ${overallDeterministicScore}
      Domain Scores: ${JSON.stringify(domainScores)}
      
      RULES:
      1. Maturity Bands: Nascent(0-24), Emerging(25-49), Operational(50-69), Scaled(70-84), Leading(85-100).
      2. If 'Data foundations' or 'Risk' domains are < 40, the organization is GATED and cannot score higher than Operational (max 69).
      3. Evidence Penalty: If the answers claim 'Scaled' or 'Leading' averages but the confidence is mostly 'SELF_REPORTED' or 'PARTIAL', you MUST apply an override score reduction to reflect reality.
      
      Generate the final overriding score, the finalized band, and clear executive rationale.`,
      prompt: `Gating constraint active: ${isGatedByDataOrRisk}. Payload detailed answers: ${JSON.stringify(payload)}`
    });

    // Enforce the hard gate even on the LLM's override decision
    let finalBand = object.overrideMaturityBand;
    if (isGatedByDataOrRisk && ["SCALED", "LEADING"].includes(finalBand)) {
      finalBand = "OPERATIONAL"; 
    }

    const compiledScorecard = {
      deterministicScore: overallDeterministicScore,
      domainScores,
      finalScore: object.overallScoreOverrideDecision,
      finalBand,
      confidencePenaltyApplied: object.confidencePenaltyApplied,
      rationale: object.rationale,
      redFlags: object.redFlags
    };

    return {
      status: "success",
      message: "Scores calculated and audited by Scoring Agent.",
      data: compiledScorecard,
      nextAgent: "recommendation"
    };
  } catch (err: any) {
    return { status: "error", message: `Scoring logic failed: ${err.message}` };
  }
}
