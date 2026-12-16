import { Injectable, NotFoundException } from '@nestjs/common';
import { ToolDefinition, ToolResult } from './tool.types';

/**
 * In-memory registry of stub tools. Real repo/FS/CI integrations are out of scope.
 */
@Injectable()
export class ToolRegistryService {
  private readonly tools = new Map<string, ToolDefinition>();

  constructor() {
    this.register({
      name: 'repo_map',
      description: 'Return a stub repository map for planning demos',
      run: () =>
        Promise.resolve({
          tool: 'repo_map',
          ok: true,
          data: {
            roots: ['src/', 'evals/', 'docs/adr/', 'test/'],
            note: 'stub — not a live filesystem walk',
          },
        }),
    });

    this.register({
      name: 'code_search',
      description: 'Stub code search over a fixed fixture corpus',
      run: (input) => {
        const raw = input?.query;
        const query = typeof raw === 'string' ? raw : '';
        return Promise.resolve({
          tool: 'code_search',
          ok: true,
          data: {
            query,
            hits: [
              {
                path: 'src/pipeline/pipeline.service.ts',
                snippet: 'runFullPipeline',
              },
            ],
          },
        });
      },
    });

    this.register({
      name: 'run_tests',
      description: 'Stub test runner result',
      run: () =>
        Promise.resolve({
          tool: 'run_tests',
          ok: true,
          data: { passed: 10, failed: 0, skipped: 0, mode: 'stub' },
        }),
    });

    this.register({
      name: 'run_lint',
      description: 'Stub lint result',
      run: () =>
        Promise.resolve({
          tool: 'run_lint',
          ok: true,
          data: { issues: 0, mode: 'stub' },
        }),
    });

    this.register({
      name: 'security_patterns',
      description: 'Stub scan for common insecure patterns',
      run: () =>
        Promise.resolve({
          tool: 'security_patterns',
          ok: true,
          data: {
            matches: [
              {
                pattern: 'hardcoded_secret',
                count: 0,
              },
            ],
            mode: 'stub',
          },
        }),
    });
  }

  register(tool: ToolDefinition): void {
    this.tools.set(tool.name, tool);
  }

  list(): Array<{ name: string; description: string }> {
    return [...this.tools.values()].map(({ name, description }) => ({
      name,
      description,
    }));
  }

  async invoke(
    name: string,
    input?: Record<string, unknown>,
  ): Promise<ToolResult> {
    const tool = this.tools.get(name);
    if (!tool) {
      throw new NotFoundException(`Unknown tool: ${name}`);
    }
    return tool.run(input);
  }
}
