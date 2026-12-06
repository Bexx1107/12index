#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');

const DEFAULT_REGISTRY = (process.env.INDEX12_REGISTRY || 'https://12index.mashina.si').replace(/\/+$/, '');

function safeDest(baseDir, fileName) {
  const base = path.resolve(baseDir);
  const resolved = path.resolve(base, fileName);
  if (resolved !== base && !resolved.startsWith(base + path.sep)) {
    throw new Error(`Unsafe file path rejected: ${fileName}`);
  }
  return resolved;
}

function printHelp() {
  console.log(`
INDEX 12 — Framework-Agnostic Open-Code UI CLI

Usage:
  index12 list                              List all 12 available UI packs
  index12 add <id|slug> [options]           Install a pack's exact source files

Options:
  --dir <path>        Target folder (default: ./ui/<slug>)
  --registry <url>    Registry base URL (default: ${DEFAULT_REGISTRY})
  -h, --help          Show this help

Examples:
  npx https://12index.mashina.si/cli.tgz list
  npx https://12index.mashina.si/cli.tgz add 10
  npx https://12index.mashina.si/cli.tgz add optical-chroma --dir ./src/ui/chroma
`);
}

function parseArgs(argv) {
  const args = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '-h' || a === '--help') {
      flags.help = true;
    } else if (a.startsWith('--')) {
      const key = a.slice(2);
      const val = argv[i + 1];
      if (!val || val.startsWith('--')) {
        console.error(`Missing value for --${key}`);
        process.exit(1);
      }
      flags[key] = val;
      i++;
    } else {
      args.push(a);
    }
  }
  return { args, flags };
}

function fetchBuffer(url, redirects = 0) {
  return new Promise((resolve, reject) => {
    if (redirects > 5) return reject(new Error(`Too many redirects for ${url}`));
    const mod = url.startsWith('https://') ? https : http;
    const req = mod.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        const nextUrl = new URL(res.headers.location, url).href;
        res.resume();
        return resolve(fetchBuffer(nextUrl, redirects + 1));
      }
      if (res.statusCode < 200 || res.statusCode >= 300) {
        res.resume();
        return reject(new Error(`Registry returned HTTP ${res.statusCode} for ${url}`));
      }
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks)));
    });
    req.on('error', (err) => reject(new Error(`Could not connect to registry at ${url} (${err.message})`)));
  });
}

async function fetchJson(url) {
  const buf = await fetchBuffer(url);
  return JSON.parse(buf.toString('utf8'));
}

function buildUsageMd(regItem) {
  const htmlFile = regItem.files.find((f) => f.name === 'index.html');
  const fontLinks = (htmlFile?.content || '').match(/<link[^>]*fonts\.googleapis[^>]*>/g) || [];
  const engineFiles = regItem.files.filter((f) => f.name.endsWith('.js') && f.name !== 'app.js');

  const lines = [
    `# ${regItem.title}`,
    '',
    regItem.description,
    '',
    '## Exact Files Installed',
    ...regItem.files.map((f) => `- \`${f.name}\``),
    ...(regItem.binaryAssets || []).map((b) => `- \`${b.name}\``),
    '',
    '## Quick Integration (Any Framework or Plain HTML)',
    '1. Load the Google Fonts in your `<head>`:',
    '```html',
    ...(fontLinks.length ? fontLinks : ['<!-- No external Google Fonts required -->']),
    '```',
    '2. Import `styles.css` in your app or `<head>`:',
    '```html',
    '<link rel="stylesheet" href="./styles.css" />',
    '```',
  ];

  if (engineFiles.length > 0) {
    lines.push(
      '3. Import and initialize the pack engine module:',
      '```html',
      ...engineFiles.map((ef) => `<script type="module" src="./${ef.name}"></script>`),
      '```'
    );
  }

  lines.push(
    '',
    '## Note for Coding Agents (Antigravity, Cursor, Claude Code, Codex)',
    '- **DO NOT** rewrite or approximate the CSS, SVG icons, or engine JS.',
    '- Import `styles.css` and the engine module directly, and copy exact component markup patterns from `app.js` and `index.html`.',
    ''
  );

  return lines.join('\n');
}

async function cmdList(registry) {
  const idx = await fetchJson(`${registry}/registry/index.json`);
  console.log(`\nINDEX 12 Registry (${idx.packs.length} packs) — ${registry}\n`);
  for (const p of idx.packs) {
    console.log(`  ${p.id}  ${p.slug.padEnd(22)}  ${p.name} (${p.tag})`);
  }
  console.log(`\nInstall any pack with:  npx https://12index.mashina.si/cli.tgz add <id|slug>\n`);
}

async function cmdAdd(target, flags, registry) {
  if (!target) {
    console.error('Please specify a pack ID or slug, e.g.: index12 add 10  or  index12 add topo-contour');
    process.exit(1);
  }

  const idx = await fetchJson(`${registry}/registry/index.json`);
  const norm = String(target).trim().toLowerCase();
  const padded = /^\d+$/.test(norm) ? norm.padStart(2, '0') : norm;

  const entry = idx.packs.find(
    (p) => p.id === padded || p.slug.toLowerCase() === norm
  );

  if (!entry) {
    console.error(`Unknown pack "${target}". Run "index12 list" to see all 12 packs.`);
    process.exit(1);
  }

  const regItem = await fetchJson(`${registry}/registry/${entry.slug}.json`);
  const outDir = path.resolve(process.cwd(), flags.dir || path.join('ui', entry.slug));
  fs.mkdirSync(outDir, { recursive: true });

  const written = [];
  for (const f of regItem.files) {
    const dest = safeDest(outDir, f.name);
    fs.writeFileSync(dest, f.content, 'utf8');
    written.push(f.name);
  }

  for (const bin of regItem.binaryAssets || []) {
    const assetUrl = `${registry}/${bin.url.replace(/^\/+/, '')}`;
    const buf = await fetchBuffer(assetUrl);
    fs.writeFileSync(safeDest(outDir, bin.name), buf);
    written.push(bin.name);
  }

  fs.writeFileSync(path.join(outDir, 'USAGE.md'), buildUsageMd(regItem), 'utf8');
  written.push('USAGE.md');

  console.log(`\n✓ Installed ${regItem.title} into ${outDir}`);
  console.log(`  Files (${written.length}): ${written.join(', ')}`);
  console.log(`  Open ${path.join(outDir, 'USAGE.md')} for integration steps.\n`);
}

async function main() {
  const { args, flags } = parseArgs(process.argv.slice(2));
  const cmd = args[0];

  if (flags.help || !cmd) {
    printHelp();
    return;
  }

  const registry = (flags.registry || DEFAULT_REGISTRY).replace(/\/+$/, '');

  if (cmd === 'list' || cmd === 'ls') {
    await cmdList(registry);
  } else if (cmd === 'add' || cmd === 'install') {
    await cmdAdd(args[1], flags, registry);
  } else {
    console.error(`Unknown command "${cmd}".`);
    printHelp();
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(`\nError: ${err.message}\n`);
  process.exit(1);
});
