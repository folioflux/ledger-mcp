import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { VERSION } from '../src/index.js';

const read = (relative: string): Record<string, unknown> =>
  JSON.parse(readFileSync(new URL(relative, import.meta.url), 'utf8')) as Record<string, unknown>;

describe('MCP Registry metadata', () => {
  const server = read('../../../server.json');
  const pkg = read('../package.json');
  const packages = server['packages'] as { identifier: string; version: string }[];

  it('names the server as package.json does', () => {
    expect(pkg['mcpName']).toBe(server['name']);
    expect(packages[0]?.identifier).toBe(pkg['name']);
  });

  it('carries the package version', () => {
    expect(server['version']).toBe(pkg['version']);
    expect(packages[0]?.version).toBe(pkg['version']);
    expect(VERSION).toBe(pkg['version']);
  });
});
