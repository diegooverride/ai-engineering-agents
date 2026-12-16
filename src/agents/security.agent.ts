import { Injectable } from '@nestjs/common';
import { StubLlmService } from '../llm/stub-llm.service';
import { ToolRegistryService } from '../tools/tool-registry.service';
import { BaseAgent } from './base-agent';
import { AgentRole } from './agent.types';

@Injectable()
export class SecurityAgent extends BaseAgent {
  readonly role: AgentRole = 'security';
  protected readonly tools = ['security_patterns', 'code_search'];

  constructor(llm: StubLlmService, tools: ToolRegistryService) {
    super(llm, tools);
  }
}
