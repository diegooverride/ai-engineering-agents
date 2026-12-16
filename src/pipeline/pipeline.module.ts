import { Module } from '@nestjs/common';
import { AgentsModule } from '../agents/agents.module';
import { ObservabilityModule } from '../observability/observability.module';
import { SafetyModule } from '../safety/safety.module';
import { PipelineService } from './pipeline.service';

@Module({
  imports: [AgentsModule, SafetyModule, ObservabilityModule],
  providers: [PipelineService],
  exports: [PipelineService],
})
export class PipelineModule {}
