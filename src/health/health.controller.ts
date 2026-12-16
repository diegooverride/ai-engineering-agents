import { Controller, Get } from '@nestjs/common';
import { ToolRegistryService } from '../tools/tool-registry.service';

@Controller('health')
export class HealthController {
  constructor(private readonly tools: ToolRegistryService) {}

  @Get()
  check() {
    return {
      status: 'ok',
      llm: 'stub',
      tools: this.tools.list().length,
    };
  }
}
