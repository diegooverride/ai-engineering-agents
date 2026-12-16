export interface ToolResult {
  tool: string;
  ok: boolean;
  data: Record<string, unknown>;
}

export interface ToolDefinition {
  name: string;
  description: string;
  run: (input?: Record<string, unknown>) => Promise<ToolResult>;
}
