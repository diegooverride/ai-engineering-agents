import { NotFoundException } from '@nestjs/common';
import { ToolRegistryService } from './tool-registry.service';

describe('ToolRegistryService', () => {
  const registry = new ToolRegistryService();

  it('lists built-in stub tools', () => {
    const names = registry.list().map((t) => t.name);
    expect(names).toEqual(
      expect.arrayContaining([
        'repo_map',
        'code_search',
        'run_tests',
        'run_lint',
        'security_patterns',
      ]),
    );
  });

  it('invokes repo_map stub', async () => {
    const result = await registry.invoke('repo_map');
    expect(result.ok).toBe(true);
    expect(result.data.roots).toEqual(
      expect.arrayContaining(['src/', 'evals/']),
    );
  });

  it('rejects unknown tools', async () => {
    await expect(registry.invoke('missing')).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });
});
