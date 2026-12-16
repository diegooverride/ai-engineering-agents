import { AgentStepResult } from '../agents/agent.types';
import { CostSnapshot } from '../observability/cost-meter.service';

export type RunKind = 'full_pipeline';

export type RunStatus =
  'queued' | 'running' | 'awaiting_hitl' | 'completed' | 'rejected' | 'failed';

export interface HitlDecision {
  decision: 'approve' | 'reject';
  note?: string;
  decidedAt: string;
}

export interface AgentRun {
  id: string;
  kind: RunKind;
  prompt: string;
  status: RunStatus;
  correlationId: string;
  createdAt: string;
  updatedAt: string;
  steps: AgentStepResult[];
  injectionReasons: string[];
  hitl?: HitlDecision;
  cost?: CostSnapshot;
  error?: string;
}
