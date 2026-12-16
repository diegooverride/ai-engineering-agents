import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { LlmClient, LlmRequest, LlmResponse, LlmUsage } from './llm.types';

function estimateTokens(text: string): number {
  return Math.max(1, Math.ceil(text.length / 4));
}

/**
 * Deterministic offline LLM stub — no vendor API calls.
 * Enough for demos, unit tests, evals, and CI without secrets.
 */
@Injectable()
export class StubLlmService implements LlmClient {
  constructor(private readonly config: ConfigService) {}

  complete(request: LlmRequest): Promise<LlmResponse> {
    const userText = request.messages
      .filter((m) => m.role === 'user')
      .map((m) => m.content)
      .join('\n');
    const kind = request.responseKind ?? 'generic';
    const structured = this.buildStructured(kind, userText);
    const content = JSON.stringify(structured, null, 2);
    const usage: LlmUsage = {
      inputTokens: estimateTokens(
        request.messages.map((m) => m.content).join(' '),
      ),
      outputTokens: estimateTokens(content),
    };

    return Promise.resolve({
      content,
      structured,
      usage,
      model: this.config.get<string>('llm.model') ?? 'stub-deterministic-v1',
      provider: this.config.get<string>('llm.provider') ?? 'stub',
    });
  }

  private buildStructured(
    kind: string,
    prompt: string,
  ): Record<string, unknown> {
    const trimmed = prompt.trim().slice(0, 240);
    switch (kind) {
      case 'architect':
        return {
          agent: 'architect',
          summary: `Architecture sketch for: ${trimmed}`,
          modules: ['orchestration', 'tools', 'safety', 'observability'],
          risks: ['stub LLM is not production-grade reasoning'],
        };
      case 'security':
        return {
          agent: 'security',
          summary: `Security review notes for: ${trimmed}`,
          findings: [
            {
              severity: 'info',
              title: 'Prompt-injection gate is heuristic-only',
            },
          ],
        };
      case 'qa':
        return {
          agent: 'qa',
          summary: `QA plan for: ${trimmed}`,
          cases: ['happy path', 'HITL pause/resume', 'injection pause'],
        };
      case 'reviewer':
        return {
          agent: 'reviewer',
          summary: `Review checklist for: ${trimmed}`,
          verdict: 'approve_with_nits',
          nits: ['Document stub LLM limitations in README'],
        };
      case 'docs':
        return {
          agent: 'docs',
          summary: `Docs outline for: ${trimmed}`,
          sections: ['Problem', 'Architecture', 'Run', 'Test', 'Status'],
        };
      default:
        return {
          agent: 'generic',
          summary: trimmed || 'empty prompt',
        };
    }
  }
}
