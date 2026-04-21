export const ASSESSMENT_DOMAINS = [
  { id: "strategy", name: "Strategy and business value", weight: 0.15 },
  { id: "use_cases", name: "Use cases and process opportunity", weight: 0.10 },
  { id: "operating_model", name: "Operating model and governance", weight: 0.15 },
  { id: "data", name: "Data foundations", weight: 0.15 },
  { id: "tech", name: "Technology and architecture", weight: 0.15 },
  { id: "risk", name: "Risk, security, and responsible AI", weight: 0.15 },
  { id: "people", name: "People, skills, and change", weight: 0.10 },
  { id: "delivery", name: "Delivery and scaling discipline", weight: 0.05 },
];

export const CORE_QUESTIONS = [
  {
    id: "q_strat_1",
    domainId: "strategy",
    prompt: "Is there a defined AI ambition linked to measurable business outcomes for the selected scope?",
    responseType: "scale",
    evidencePrompt: "Provide the AI Strategy Deck or OKR definition."
  },
  {
    id: "q_strat_2",
    domainId: "strategy",
    prompt: "Are there named sponsors and owners accountable for value delivery?",
    responseType: "scale",
    evidencePrompt: "Link to organizational chart or RACI matrix."
  },
  {
    id: "q_data_1",
    domainId: "data",
    prompt: "Are the key datasets required for priority use cases accessible, trusted, and usable?",
    responseType: "scale",
    evidencePrompt: "Link to Data Catalog export or SLA document."
  },
  {
    id: "q_risk_1",
    domainId: "risk",
    prompt: "Are acceptable-use rules, approval thresholds, and exception handling defined?",
    responseType: "scale",
    evidencePrompt: "Provide the Responsible AI Policy or Acceptable Use Policy."
  }
  // MVP-1 mock set for brevity. In reality, all 8 domains would have 3-5 questions.
];
