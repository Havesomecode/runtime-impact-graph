import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync, type SpawnSyncReturns } from 'node:child_process';
import { it } from 'node:test';

it('validates PR titles using the workflow shell without evaluating title content', () => {
  const workflow = readFileSync(
    new URL('../.github/workflows/pr-title.yml', import.meta.url),
    'utf8',
  );
  const script = workflow.split('        run: |\n')[1];
  assert.ok(script, 'workflow shell script is present');

  const cases: [string, boolean][] = [
    ['feat: add graph export', true],
    ['fix: preserve async context', true],
    ['feat(graph)!: change API', true],
    ['feat: $(exit 19)', true],
    ['feat: x\nfix: second line', false],
    ['feat: x\rsecond line', false],
    ['feat: ', false],
    ['feat:   ', false],
    ['feat(): missing scope', false],
    ['FEAT: uppercase', false],
    ['$(exit 19): injection', false],
    ['fix missing colon', false],
  ];
  for (const [title, valid] of cases) {
    const result: SpawnSyncReturns<string> = spawnSync(
      'bash',
      ['-e', '-c', script],
      {
        env: { ...process.env, PR_TITLE: title },
        encoding: 'utf8',
      },
    );
    assert.equal(result.status, valid ? 0 : 1, JSON.stringify(title));
  }
});
