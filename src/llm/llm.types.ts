export type LlmRole = 'system' | 'user' | 'assistant';

export interface LlmMessage {
  role: LlmRole;
  content: string;
}

export interface LlmRequest {
  messages: LlmMessage[];
  /** Soft hint for structured response shape; stub LLM uses this for routing. */
  responseKind?: string;
}

export interface LlmUsage {
  inputTokens: number;
  outputTokens: number;
}

export interface LlmResponse {
  content: string;
  structured?: Record<string, unknown>;
  usage: LlmUsage;
  model: string;
  provider: string;
}

export interface LlmClient {
  complete(request: LlmRequest): Promise<LlmResponse>;
}
