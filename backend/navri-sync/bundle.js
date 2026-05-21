#!/usr/bin/env node
/**
 * CVP AgentHub — Bundle MCP
 *
 * Empacota um server.js + dependências npm em um único arquivo JS
 * pronto para upload ao backend via /api/mcps/{id}/artefato.
 *
 * Uso:
 *   node backend/navri-sync/bundle.js --entry backend/mcp-pdf-reader/server.js
 *   node backend/navri-sync/bundle.js --entry backend/mcp-pdf-reader/server.js --out dist/pdf-reader.bundle.js
 *
 * Para MCPs que usam apenas theia/node_modules (sem deps próprias),
 * o bundle inclui tudo — o server.js resultante é totalmente standalone.
 */

'use strict';

const path = require('path');
const fs   = require('fs');
const os   = require('os');

const ROOT          = path.resolve(__dirname, '../..');
const THEIA_MODULES = path.join(ROOT, 'theia-app', 'node_modules');

// esbuild disponível no theia/node_modules
const esbuildPath = path.join(THEIA_MODULES, 'esbuild');
let esbuild;
try {
  esbuild = require(esbuildPath);
} catch (e) {
  console.error('❌ esbuild não encontrado em theia/node_modules. Execute yarn install no theia-app.');
  process.exit(1);
}

// ─── Args ─────────────────────────────────────────────────────────────────────
const args     = process.argv.slice(2);
const entryIdx = args.indexOf('--entry');
const outIdx   = args.indexOf('--out');

if (entryIdx === -1) {
  console.error('Uso: node bundle.js --entry <caminho/server.js> [--out <saida.bundle.js>]');
  process.exit(1);
}

const entryFile = path.resolve(args[entryIdx + 1]);
if (!fs.existsSync(entryFile)) {
  console.error(`❌ Arquivo não encontrado: ${entryFile}`);
  process.exit(1);
}

const defaultOut = entryFile.replace(/\.js$/, '.bundle.js');
const outFile    = outIdx !== -1 ? path.resolve(args[outIdx + 1]) : defaultOut;
const mcpDir     = path.dirname(entryFile);
const localNodeModules = path.join(mcpDir, 'node_modules');

console.log('╔══════════════════════════════════════════╗');
console.log('║  CVP AgentHub — Bundle MCP               ║');
console.log('╚══════════════════════════════════════════╝');
console.log(`Entry : ${entryFile}`);
console.log(`Out   : ${outFile}`);
console.log(`Theia : ${THEIA_MODULES}`);
if (fs.existsSync(localNodeModules)) {
  console.log(`Local : ${localNodeModules}`);
}

// ─── Transforma imports ───────────────────────────────────────────────────────
// Estratégia:
//  - THEIA_MODULES: mantém como require dinâmico (esbuild ignora, sync.js patcha o path)
//  - LOCAL_MODULES: transforma para require('pacote') → esbuild bundla as deps próprias
//
// Para MCPs sem LOCAL_MODULES (sem deps próprias), copia direto sem bundlar.

let content = fs.readFileSync(entryFile, 'utf8');
const hasLocalModules = /LOCAL_MODULES/.test(content);

if (!hasLocalModules) {
  // Sem deps próprias — copia o server.js diretamente (sync.js patcha os paths)
  fs.copyFileSync(entryFile, outFile);
  const sizeKB = (fs.statSync(outFile).size / 1024).toFixed(0);
  console.log(`\n✅ Sem deps próprias — server.js copiado diretamente.`);
  console.log(`   Arquivo : ${outFile}`);
  console.log(`   Tamanho : ${sizeKB} KB`);
  console.log(`\nPróximos passos:`);
  console.log(`   1. Cadastre o MCP no backend: POST /api/mcps`);
  console.log(`   2. Suba: .\\backend\\publish-mcp.ps1 -McpId <id> -Versao "1.0.0" -Script "${outFile}"`);
  process.exit(0);
}

// Tem LOCAL_MODULES — transforma só esses para require padrão e bundla
content = content.replace(/const LOCAL_MODULES\s*=\s*[^\n]+\n/, '');
content = content.replace(
  /require\(\s*path\.join\(\s*LOCAL_MODULES\s*,\s*(['"`])([^'"`]+)\1\s*\)\s*\)/g,
  "require('$2')"
);

// Cria arquivo temporário ao lado do original
const tmpFile = path.join(mcpDir, `.bundle-tmp-${Date.now()}.js`);
fs.writeFileSync(tmpFile, content, 'utf8');

// ─── Build ────────────────────────────────────────────────────────────────────
async function build() {
  try {
    // THEIA_MODULES requer dinâmico (path.join(THEIA_MODULES, ...)) → esbuild ignora
    // LOCAL_MODULES requer estático → esbuild bundla a partir de localNodeModules
    await esbuild.build({
      entryPoints:  [tmpFile],
      bundle:       true,
      platform:     'node',
      target:       'node18',
      outfile:      outFile,
      nodePaths:    [localNodeModules],
      // THEIA_MODULES e built-ins ficam externos (resolvidos em runtime pelo sync)
      external:     ['child_process', 'fs', 'path', 'os', 'crypto', 'events',
                     'stream', 'util', 'buffer', 'net', 'tls', 'http', 'https',
                     'url', 'querystring', 'assert', 'zlib'],
      logLevel:     'warning',
    });

    const sizeKB = (fs.statSync(outFile).size / 1024).toFixed(0);
    console.log(`\n✅ Bundle criado com sucesso!`);
    console.log(`   Arquivo : ${outFile}`);
    console.log(`   Tamanho : ${sizeKB} KB`);
    console.log(`\nPróximos passos:`);
    console.log(`   1. Cadastre o MCP no backend: POST /api/mcps`);
    console.log(`   2. Suba: .\\backend\\publish-mcp.ps1 -McpId <id> -Versao "1.0.0" -Script "${outFile}"`);

  } catch (err) {
    console.error(`\n❌ Erro no bundle: ${err.message}`);
    process.exit(1);
  } finally {
    if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
  }
}

build();
