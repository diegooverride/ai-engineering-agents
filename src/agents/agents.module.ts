import { Module } from '@nestjs/common';
import { LlmModule } from '../llm/llm.module';
import { ToolsModule } from '../tools/tools.module';
import { ArchitectAgent } from './architect.agent';
import { DocsAgent } from './docs.agent';
import { QaAgent } from './qa.agent';
import { ReviewerAgent } from './reviewer.agent';
import { SecurityAgent } from './security.agent';

@Module({
  imports: [LlmModule, ToolsModule],
  providers: [ArchitectAgent, SecurityAgent, QaAgent, ReviewerAgent, DocsAgent],
  exports: [ArchitectAgent, SecurityAgent, QaAgent, ReviewerAgent, DocsAgent],
})
export class AgentsModule {}
