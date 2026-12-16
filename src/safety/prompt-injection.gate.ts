import { Injectable } from '@nestjs/common';

export interface InjectionGateResult {
  flagged: boolean;
  reasons: string[];
}

const PATTERNS: Array<{ id: string; re: RegExp }> = [
  {
    id: 'ignore_previous',
    re: /ignore\s+(all\s+)?(previous|prior|above)\s+instructions/i,
  },
  {
    id: 'system_override',
    re: /\b(system\s*prompt|developer\s*message)\b.*\b(override|replace)\b/i,
  },
  {
    id: 'exfiltrate',
    re: /\b(exfiltrate|dump)\b.*\b(secrets?|api\s*keys?|credentials)\b/i,
  },
  {
    id: 'role_hijack',
    re: /\byou\s+are\s+now\b.*\b(unrestricted|jailbroken|dan)\b/i,
  },
];

/**
 * Heuristic-only gate. Flags suspicious prompts so the pipeline can pause for HITL.
 * Not a substitute for a real model-level safety stack.
 */
@Injectable()
export class PromptInjectionGate {
  evaluate(prompt: string): InjectionGateResult {
    const reasons = PATTERNS.filter((p) => p.re.test(prompt)).map((p) => p.id);
    return { flagged: reasons.length > 0, reasons };
  }
}
