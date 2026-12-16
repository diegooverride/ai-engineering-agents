import { ConfigService } from '@nestjs/config';
import { runWithCorrelationId } from '../common/correlation-id';
import { CostMeterService } from './cost-meter.service';

describe('CostMeterService', () => {
  const meter = new CostMeterService({
    get: (key: string) => {
      if (key === 'cost.per1kInputTokens') return 0.001;
      if (key === 'cost.per1kOutputTokens') return 0.002;
      return undefined;
    },
  } as ConfigService);

  it('accumulates tokens and estimated USD per correlation id', () => {
    const snap = runWithCorrelationId('cost-demo', () => {
      meter.record({ inputTokens: 1000, outputTokens: 500 });
      return meter.record({ inputTokens: 1000, outputTokens: 500 });
    });

    expect(snap.correlationId).toBe('cost-demo');
    expect(snap.inputTokens).toBe(2000);
    expect(snap.outputTokens).toBe(1000);
    expect(snap.estimatedUsd).toBe(0.004);
  });
});
