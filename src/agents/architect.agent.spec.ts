import { ConfigService } from '@nestjs/config';
import { StubLlmService } from '../llm/stub-llm.service';
import { ToolRegistryService } from '../tools/tool-registry.service';
import { ArchitectAgent } from './architect.agent';

describe('ArchitectAgent', () => {
  it('returns structured architect output with tool calls', async () => {
    const llm = new StubLlmService({
      get: (key: string) =>
        key === 'llm.model'
          ? 'stub'
          : key === 'llm.provider'
            ? 'stub'
            : undefined,
    } as ConfigService);
    const agent = new ArchitectAgent(llm, new ToolRegistryService());
    const result = await agent.run({ prompt: 'Design a module', prior: [] });
    expect(result.agent).toBe('architect');
    expect(result.output.agent).toBe('architect');
    expect(result.toolCalls.length).toBeGreaterThan(0);
    expect(result.usage.inputTokens).toBeGreaterThan(0);
  });
});
