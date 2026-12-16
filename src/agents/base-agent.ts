import { StubLlmService } from '../llm/stub-llm.service';
import { ToolRegistryService } from '../tools/tool-registry.service';
import { AgentContext, AgentRole, AgentStepResult } from './agent.types';

export abstract class BaseAgent {
  abstract readonly role: AgentRole;
  protected abstract readonly tools: string[];

  constructor(
    protected readonly llm: StubLlmService,
    protected readonly toolsRegistry: ToolRegistryService,
  ) {}

  async run(ctx: AgentContext): Promise<AgentStepResult> {
    const toolCalls: AgentStepResult['toolCalls'] = [];
    for (const tool of this.tools) {
      const result = await this.toolsRegistry.invoke(tool, {
        query: ctx.prompt,
      });
      toolCalls.push({ tool: result.tool, ok: result.ok });
    }

    const response = await this.llm.complete({
      responseKind: this.role,
      messages: [
        {
          role: 'system',
          content: `You are the ${this.role} agent in an engineering pipeline.`,
        },
        {
          role: 'user',
          content: ctx.prompt,
        },
      ],
    });

    return {
      agent: this.role,
      output: response.structured ?? { content: response.content },
      toolCalls,
      usage: response.usage,
    };
  }
}
