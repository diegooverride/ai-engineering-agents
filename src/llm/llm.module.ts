import { Module } from '@nestjs/common';
import { StubLlmService } from './stub-llm.service';

@Module({
  providers: [StubLlmService],
  exports: [StubLlmService],
})
export class LlmModule {}
