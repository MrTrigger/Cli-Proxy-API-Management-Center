import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';

const readProjectFile = (path: string) =>
  readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const packageJson = JSON.parse(readProjectFile('package.json')) as { packageManager: string };
const bunVersion = packageJson.packageManager.match(/^bun@(\d+\.\d+\.\d+)$/)?.[1];

describe('Bun toolchain version', () => {
  test('pins an exact Bun release', () => {
    expect(bunVersion).toBeDefined();
  });

  test('.github/workflows/release.yml uses the pinned Bun release', () => {
    expect(readProjectFile('.github/workflows/release.yml')).toContain(
      `bun-version: '${bunVersion}'`
    );
  });

  // Triggerlab fork: CI runs on Buildkite and the image builds the console in Docker.
  test('Buildkite verification installs the pinned Bun release', () => {
    expect(readProjectFile('scripts/buildkite-ci.py')).toContain(`bun@${bunVersion}`);
  });

  test('the image builds the console with the pinned Bun release', () => {
    expect(readProjectFile('Dockerfile')).toContain(`FROM oven/bun:${bunVersion} AS console`);
  });

  test.each(['README.md', 'README_CN.md'])('%s documents the pinned Bun release', (path) => {
    expect(readProjectFile(path)).toContain(`**Bun ${bunVersion}**`);
  });

  test('repository guidance documents the pinned Bun release', () => {
    expect(readProjectFile('AGENTS.md')).toContain(`\`bun@${bunVersion}\``);
  });
});
