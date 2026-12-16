import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { requireCorrelationId } from '../common/correlation-id';

export interface CostSnapshot {
  correlationId: string;
  inputTokens: number;
  outputTokens: number;
  estimatedUsd: number;
}

/**
 * Lightweight in-memory cost meter stub keyed by correlation id.
 */
@Injectable()
export class CostMeterService {
  private readonly byCorrelation = new Map<string, CostSnapshot>();

  constructor(private readonly config: ConfigService) {}

  record(usage: { inputTokens: number; outputTokens: number }): CostSnapshot {
    const correlationId = requireCorrelationId();
    const existing = this.byCorrelation.get(correlationId) ?? {
      correlationId,
      inputTokens: 0,
      outputTokens: 0,
      estimatedUsd: 0,
    };

    const inputTokens = existing.inputTokens + usage.inputTokens;
    const outputTokens = existing.outputTokens + usage.outputTokens;
    const per1kIn = this.config.get<number>('cost.per1kInputTokens') ?? 0.001;
    const per1kOut = this.config.get<number>('cost.per1kOutputTokens') ?? 0.002;
    const estimatedUsd =
      (inputTokens / 1000) * per1kIn + (outputTokens / 1000) * per1kOut;

    const snapshot: CostSnapshot = {
      correlationId,
      inputTokens,
      outputTokens,
      estimatedUsd: Number(estimatedUsd.toFixed(6)),
    };
    this.byCorrelation.set(correlationId, snapshot);
    return snapshot;
  }

  get(correlationId: string): CostSnapshot | undefined {
    return this.byCorrelation.get(correlationId);
  }
}
