import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";
import { AgentContext, AgentResult } from "./types";
import { runEvidenceAgent } from "./evidenceAgent";
import { runScoringAgent } from "./scoringAgent";

// In MVP, we map agent names to their concrete executable function
const AGENT_REGISTRY: Record<string, Function> = {
  evidence: runEvidenceAgent,
  scoring: runScoringAgent,
  // ... other agents added subsequently
};

/**
 * Supervisor translates workflow state to the correct bounded agent
 */
export async function dispatchTask(context: AgentContext, payload: any, expectedAgent?: string): Promise<AgentResult> {
  // If the flow hard-coded the next agent, invoke directly
  if (expectedAgent && AGENT_REGISTRY[expectedAgent]) {
    return await AGENT_REGISTRY[expectedAgent](context, payload);
  }

  // Otherwise, use generic LLM routing to decide the next best agent based on payload state
  try {
    const { text: routingChoice } = await generateText({
      model: openai("gpt-4o"),
      system: `You are the Assessment Platform Supervisor.
      Your job is to route the current data payload to the correct next specialized agent.
      
      Available Agents:
      - "intake": if payload is raw assessment scope
      - "evidence": if payload contains file uploads or URLs to parse
      - "scoring": if payload contains fully answered questionnaire
      - "recommendation": if payload contains scorecard requiring roadmap
      - "qa": if manual override or checking is required.
      
      Respond with ONLY the exact string name of the agent.`,
      prompt: `Payload Context: ${JSON.stringify(payload).substring(0, 500)}`
    });

    const selectedAgent = routingChoice.trim().toLowerCase();

    if (AGENT_REGISTRY[selectedAgent]) {
      console.log(`Supervisor matched routing to: ${selectedAgent}`);
      return await AGENT_REGISTRY[selectedAgent](context, payload);
    } else {
      return { status: "error", message: `Supervisor selected unknown agent: ${selectedAgent}` };
    }
  } catch (err: any) {
    return { status: "error", message: err.message };
  }
}
