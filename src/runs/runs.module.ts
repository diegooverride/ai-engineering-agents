import { Module } from '@nestjs/common';
import { PipelineModule } from '../pipeline/pipeline.module';
import { RunsController } from './runs.controller';
import { RunsService } from './runs.service';

@Module({
  imports: [PipelineModule],
  controllers: [RunsController],
  providers: [RunsService],
})
export class RunsModule {}
