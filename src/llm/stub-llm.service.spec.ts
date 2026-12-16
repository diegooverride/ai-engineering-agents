import { ConfigService } from '@nestjs/config';
import { StubLlmService } from './stub-llm.service';

describe('StubLlmService', () => {
  const llm = new StubLlmService({
    get: (key: string) =>
      key === 'llm.model'
        ? 'stub-deterministic-v1'
        : key === 'llm.provider'
          ? 'stub'
          : undefined,
  } as ConfigService);

  it('returns deterministic structured architect output', async () => {
    const a = await llm.complete({
      responseKind: 'architect',
      messages: [{ role: 'user', content: 'Design X' }],
    });
    const b = await llm.complete({
      responseKind: 'architect',
      messages: [{ role: 'user', content: 'Design X' }],
    });
    expect(a.structured).toEqual(b.structured);
    expect(a.provider).toBe('stub');
    expect(a.usage.outputTokens).toBeGreaterThan(0);
  });
});
