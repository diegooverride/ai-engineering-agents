import { Module } from '@nestjs/common';
import { PromptInjectionGate } from './prompt-injection.gate';

@Module({
  providers: [PromptInjectionGate],
  exports: [PromptInjectionGate],
})
export class SafetyModule {}
