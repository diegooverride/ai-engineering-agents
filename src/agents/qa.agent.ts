import { Injectable } from '@nestjs/common';
import { StubLlmService } from '../llm/stub-llm.service';
import { ToolRegistryService } from '../tools/tool-registry.service';
import { BaseAgent } from './base-agent';
import { AgentRole } from './agent.types';

@Injectable()
export class QaAgent extends BaseAgent {
  readonly role: AgentRole = 'qa';
  protected readonly tools = ['run_tests', 'run_lint'];

  constructor(llm: StubLlmService, tools: ToolRegistryService) {
    super(llm, tools);
  }
}
