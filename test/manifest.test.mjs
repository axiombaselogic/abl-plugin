import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('server.json declares the official MCP Registry remote endpoint', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'server.json'), 'utf8'));
  assert.equal(manifest.name, 'com.axiombaselogic/abl');
  assert.equal(manifest.websiteUrl, 'https://axiombaselogic.com');
  assert.ok(Array.isArray(manifest.remotes) && manifest.remotes.length > 0);
  assert.equal(manifest.remotes[0].type, 'streamable-http');
  assert.equal(manifest.remotes[0].url, 'https://app.axiombaselogic.com/mcp');
});

test('plugin/.mcp.json points to the hosted HTTPS MCP endpoint', () => {
  const mcp = JSON.parse(fs.readFileSync(path.join(root, 'plugin', '.mcp.json'), 'utf8'));
  assert.equal(mcp.mcpServers.axiombaselogic.type, 'http');
  assert.equal(mcp.mcpServers.axiombaselogic.url, 'https://app.axiombaselogic.com/mcp');
});

test('scripts/abl-mcp.mjs parses cleanly and enforces SHA-256 verification', () => {
  const launcherPath = path.join(root, 'scripts', 'abl-mcp.mjs');
  execFileSync(process.execPath, ['--check', launcherPath], { stdio: 'pipe' });
  const src = fs.readFileSync(launcherPath, 'utf8');
  assert.match(src, /SHA256SUMS/);
  assert.match(src, /createHash\(['"]sha256['"]\)/);
  assert.doesNotMatch(src, /console\.log\(/);
});
