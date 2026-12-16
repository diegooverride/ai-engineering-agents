export type AgentRole = 'architect' | 'security' | 'qa' | 'reviewer' | 'docs';

export interface AgentStepResult {
  agent: AgentRole;
  output: Record<string, unknown>;
  toolCalls: Array<{ tool: string; ok: boolean }>;
  usage: { inputTokens: number; outputTokens: number };
}

export interface AgentContext {
  prompt: string;
  prior: AgentStepResult[];
}
