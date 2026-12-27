#!/usr/bin/env node
/**
 * Zero-dependency MCP stdio launcher for AxiomBaseLogic (`abl mcp`).
 * Ensures the signed `abl` binary is installed locally (verifying SHA256SUMS)
 * and proxies stdio directly to `abl mcp`. Never writes to stdout.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import https from 'node:https';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';

const DOWNLOAD_BASE = (process.env.ABL_DOWNLOAD || 'https://axiombaselogic.com/abl').replace(/\/+$/, '');

function log(msg) {
  process.stderr.write(`[abl-mcp] ${msg}\n`);
}

function platformAsset() {
  const osMap = { darwin: 'darwin', linux: 'linux', win32: 'windows' };
  const archMap = { arm64: 'arm64', x64: 'amd64' };
  const goos = osMap[process.platform];
  const goarch = archMap[process.arch];
  if (!goos || !goarch) {
    throw new Error(`Unsupported platform: ${process.platform}/${process.arch}`);
  }
  const ext = goos === 'windows' ? '.exe' : '';
  return { goos, goarch, ext, asset: `abl-${goos}-${goarch}${ext}` };
}

function installDir() {
  if (process.platform === 'win32') {
    const base = process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local');
    return path.join(base, 'Programs', 'abl');
  }
  return path.join(os.homedir(), '.local', 'bin');
}

function findExistingBinary(ext) {
  const name = `abl${ext}`;
  const localBin = path.join(installDir(), name);
  if (fs.existsSync(localBin)) return localBin;

  const probe = spawnSync(process.platform === 'win32' ? 'where' : 'which', ['abl'], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  });
  if (probe.status === 0 && probe.stdout) {
    const first = probe.stdout.split(/\r?\n/).map((s) => s.trim()).find(Boolean);
    if (first && fs.existsSync(first)) return first;
  }
  return null;
}

const MAX_DOWNLOAD_BYTES = 50 * 1024 * 1024;

function fetchBuffer(rawUrl, redirects = 5) {
  return new Promise((resolve, reject) => {
    let parsed;
    try {
      parsed = new URL(rawUrl);
    } catch {
      reject(new Error(`Invalid download URL: ${rawUrl}`));
      return;
    }
    if (parsed.protocol !== 'https:') {
      reject(new Error(`Refusing non-HTTPS download URL: ${rawUrl}`));
      return;
    }
    const req = https.get(parsed, { headers: { 'User-Agent': 'abl-mcp-launcher/0.9.1' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && redirects > 0) {
        const nextUrl = new URL(res.headers.location, parsed).toString();
        res.resume();
        resolve(fetchBuffer(nextUrl, redirects - 1));
        return;
      }
      if (res.statusCode !== 200) {
        res.resume();
        reject(new Error(`GET ${rawUrl} returned HTTP ${res.statusCode}`));
        return;
      }
      const chunks = [];
      let total = 0;
      res.on('data', (c) => {
        total += c.length;
        if (total > MAX_DOWNLOAD_BYTES) {
          req.destroy(new Error(`Download exceeded ${MAX_DOWNLOAD_BYTES} byte limit`));
          return;
        }
        chunks.push(c);
      });
      res.on('end', () => resolve(Buffer.concat(chunks)));
    });
    req.on('error', reject);
    req.setTimeout(60_000, () => req.destroy(new Error(`Timed out downloading ${rawUrl}`)));
  });
}

async function ensureBinary() {
  const { ext, asset } = platformAsset();
  const existing = findExistingBinary(ext);
  if (existing) return existing;

  log(`Downloading ${asset} from ${DOWNLOAD_BASE}...`);
  const sumsText = (await fetchBuffer(`${DOWNLOAD_BASE}/SHA256SUMS`)).toString('utf8');
  let expected = '';
  for (const line of sumsText.split(/\r?\n/)) {
    const parts = line.trim().split(/\s+/);
    if (parts.length >= 2 && parts[1] === asset) {
      expected = parts[0].toLowerCase();
      break;
    }
  }
  if (!expected) {
    throw new Error(`Checksum for ${asset} not found in SHA256SUMS`);
  }

  const binBuf = await fetchBuffer(`${DOWNLOAD_BASE}/${asset}`);
  const actual = crypto.createHash('sha256').update(binBuf).digest('hex');
  if (actual !== expected) {
    throw new Error(`SHA-256 checksum mismatch for ${asset} (expected ${expected}, got ${actual})`);
  }

  const dir = installDir();
  fs.mkdirSync(dir, { recursive: true });
  const target = path.join(dir, `abl${ext}`);
  const stageDir = fs.mkdtempSync(path.join(dir, '.abl-stage-'));
  const tmp = path.join(stageDir, `abl${ext}`);
  try {
    fs.writeFileSync(tmp, binBuf, { mode: 0o755 });
    fs.renameSync(tmp, target);
  } finally {
    fs.rmSync(stageDir, { recursive: true, force: true });
  }
  if (process.platform !== 'win32') {
    fs.chmodSync(target, 0o755);
  }
  log(`Installed verified abl binary to ${target}`);
  return target;
}

async function main() {
  const bin = await ensureBinary();
  const child = spawn(bin, ['mcp', ...process.argv.slice(2)], {
    stdio: 'inherit',
  });
  child.on('exit', (code, signal) => {
    if (signal) process.kill(process.pid, signal);
    process.exit(code ?? 0);
  });
  child.on('error', (err) => {
    log(`Failed to launch ${bin}: ${err.message}`);
    process.exit(1);
  });
}

main().catch((err) => {
  log(err.message);
  process.exit(1);
});
