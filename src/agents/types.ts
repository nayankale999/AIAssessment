// Shared payload types between agents

export interface AgentContext {
  assessmentId: string;
  userId: string;
  history?: object[];
}

export interface AgentResult {
  status: "success" | "error" | "requires_human";
  data?: any;
  message: string;
  nextAgent?: string; // e.g., 'scoring', 'report'
}

export type BaseAgent = (context: AgentContext, payload: any) => Promise<AgentResult>;
