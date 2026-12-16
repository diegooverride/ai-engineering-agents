import { Module } from '@nestjs/common';
import { CostMeterService } from './cost-meter.service';

@Module({
  providers: [CostMeterService],
  exports: [CostMeterService],
})
export class ObservabilityModule {}
