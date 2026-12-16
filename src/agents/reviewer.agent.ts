import { Injectable } from '@nestjs/common';
import { StubLlmService } from '../llm/stub-llm.service';
import { ToolRegistryService } from '../tools/tool-registry.service';
import { BaseAgent } from './base-agent';
import { AgentRole } from './agent.types';

@Injectable()
export class ReviewerAgent extends BaseAgent {
  readonly role: AgentRole = 'reviewer';
  protected readonly tools = ['code_search', 'run_lint'];

  constructor(llm: StubLlmService, tools: ToolRegistryService) {
    super(llm, tools);
  }
}
