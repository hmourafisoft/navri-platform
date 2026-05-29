#!/usr/bin/env node
/**
 * CVP AgentHub — Sync
 *
 * Baixa MCPs e Agentes do backend e configura o Theia local automaticamente.
 * Execute antes de iniciar o Theia:
 *
 *   node backend/navri-sync/sync.js
 *   node backend/navri-sync/sync.js --api http://outro-host
 *
 * O que faz:
 *   1. GET /api/mcps/ativos         → baixa server.js de cada MCP (se versão mudou)
 *   2. Atualiza settings.json       → registra MCPs do backend + mantém locais
 *   3. GET /api/agentes/ativos      → adiciona agentes novos ao customAgents.yml
 *   4. Atualiza agentSettings       → vincula mcpFunctions por agente
 */

'use strict';

const path = require('path');
const fs   = require('fs');
const http = require('http');
const https = require('https');

// ─── Caminhos ─────────────────────────────────────────────────────────────────
const ROOT          = path.resolve(__dirname, '../..');
const THEIA_MODULES = path.join(ROOT, 'theia-app', 'node_modules');
const SETTINGS_PATH = path.join(ROOT, 'theia-app', 'applications', 'electron', 'data', 'user-data', 'settings.json');
const AGENTS_YML    = path.join(ROOT, 'theia-app', 'applications', 'electron', 'data', 'user-data', 'prompt-templates', 'customAgents.yml');
const CACHE_DIR     = path.join(ROOT, 'theia-app', 'applications', 'electron', 'data', 'mcp-cache');

const yaml = require(path.join(THEIA_MODULES, 'js-yaml'));

// ─── Config ───────────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
const apiIdx = args.indexOf('--api');
const API_BASE = (apiIdx !== -1 ? args[apiIdx + 1] : null)
  || process.env.NAVRI_API_BASE
  || 'http://servicosstdev.caixavidaeprevidencia.intranet';

// ─── HTTP helpers ─────────────────────────────────────────────────────────────
function fetchJson(url, timeoutMs = 8000) {
  return new Promise((resolve, reject) => {
    const mod = url.startsWith('https') ? https : http;
    const req = mod.get(url, { timeout: timeoutMs }, res => {
      let body = '';
      res.on('data', d => body += d);
      res.on('end', () => {
        try { resolve(JSON.parse(body)); }
        catch (e) { reject(new Error(`JSON inválido de ${url}: ${e.message}`)); }
      });
    });
    req.on('error', reject);
    req.on('timeout', () => { req.destroy(); reject(new Error(`Timeout: ${url}`)); });
  });
}

function fetchBinary(url, timeoutMs = 30000) {
  return new Promise((resolve, reject) => {
    const mod = url.startsWith('https') ? https : http;
    const req = mod.get(url, { timeout: timeoutMs }, res => {
      if (res.statusCode !== 200) {
        reject(new Error(`HTTP ${res.statusCode} em ${url}`));
        res.resume();
        return;
      }
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks)));
    });
    req.on('error', reject);
    req.on('timeout', () => { req.destroy(); reject(new Error(`Timeout: ${url}`)); });
  });
}

// ─── Patching do server.js baixado ───────────────────────────────────────────
// Substitui paths relativos (usados no repo) por caminhos absolutos da máquina atual.
function patchServerJs(content, mcpCacheDir) {
  return content
    // THEIA_MODULES → caminho absoluto do theia/node_modules desta instalação
    .replace(
      /const THEIA_MODULES\s*=\s*path\.resolve\([^)]+\)/,
      `const THEIA_MODULES = ${JSON.stringify(THEIA_MODULES)}`
    )
    // LOCAL_MODULES → node_modules dentro do cache do MCP (para deps próprias como pdf-parse)
    .replace(
      /const LOCAL_MODULES\s*=\s*path\.resolve\([^)]+\)/,
      `const LOCAL_MODULES = ${JSON.stringify(path.join(mcpCacheDir, 'node_modules'))}`
    );
}

// ─── Sync MCPs ────────────────────────────────────────────────────────────────
async function syncMcps() {
  console.log('\n📦 Sincronizando MCPs...');

  let data;
  try {
    data = await fetchJson(`${API_BASE}/api/mcps/ativos`);
  } catch (e) {
    console.warn(`  ⚠  Backend inacessível (${e.message}). Usando configuração local.`);
    return null;
  }

  const mcps = data?.entidade ?? data?.Entidade ?? [];
  if (!Array.isArray(mcps) || mcps.length === 0) {
    console.log('  Nenhum MCP ativo no backend.');
    return {};
  }

  const registrados = {};   // cod → { command, args, autostart }
  const capabilities = {};  // cod → string[] (lista de tools)

  for (const mcp of mcps) {
    const id     = mcp.idMcp    ?? mcp.IdMcp;
    const cod    = mcp.codMcp   ?? mcp.CodMcp;
    const versao = mcp.nomVersaoMcp ?? mcp.NomVersaoMcp ?? '';
    const caps   = mcp.txtCapabilitiesMcp ?? mcp.TxtCapabilitiesMcp ?? '';

    capabilities[cod] = caps ? caps.split(',').map(s => s.trim()).filter(Boolean) : [];

    const cacheDir     = path.join(CACHE_DIR, cod);
    const serverJsPath = path.join(cacheDir, 'server.js');
    const versionFile  = path.join(cacheDir, 'version.txt');
    const cachedVersao = fs.existsSync(versionFile) ? fs.readFileSync(versionFile, 'utf8').trim() : '';

    const needsUpdate = cachedVersao !== versao || !fs.existsSync(serverJsPath);

    if (needsUpdate) {
      try {
        // Verifica se tem artefato
        const infoData = await fetchJson(`${API_BASE}/api/mcps/${id}/artefato/info`);
        const info = infoData?.entidade ?? infoData?.Entidade;

        if (!info?.temArtefato) {
          console.log(`  ⚠  ${cod}: sem artefato no backend — ignorado.`);
          continue;
        }

        // Baixa o server.js
        const binary  = await fetchBinary(`${API_BASE}/api/mcps/${id}/artefato/download`);
        let content   = binary.toString('utf8');

        // Patcha os caminhos
        content = patchServerJs(content, cacheDir);

        fs.mkdirSync(cacheDir, { recursive: true });
        fs.writeFileSync(serverJsPath, content, 'utf8');
        fs.writeFileSync(versionFile, versao, 'utf8');

        console.log(`  ✓  ${cod} → v${versao || 'sem versão'} (baixado)`);
      } catch (e) {
        console.warn(`  ✗  ${cod}: falha ao baixar (${e.message})`);
        // Se não conseguiu baixar mas tem cache antigo, usa o cache
        if (fs.existsSync(serverJsPath)) {
          console.log(`     Usando cache anterior de ${cod}.`);
        } else {
          continue;
        }
      }
    } else {
      console.log(`  ·  ${cod} → v${versao} (em cache)`);
    }

    registrados[cod] = {
      command: 'node',
      args: [serverJsPath],
      autostart: true,
    };
  }

  return { registrados, capabilities };
}

// ─── Sync Agentes ─────────────────────────────────────────────────────────────
async function syncAgentes(capabilities) {
  console.log('\n🤖 Sincronizando Agentes...');

  let data;
  try {
    data = await fetchJson(`${API_BASE}/api/agentes/ativos`);
  } catch (e) {
    console.warn(`  ⚠  Falha ao buscar agentes (${e.message})`);
    return [];
  }

  const agentes = data?.entidade ?? data?.Entidade ?? [];
  if (!Array.isArray(agentes) || agentes.length === 0) {
    console.log('  Nenhum agente ativo no backend.');
    return [];
  }

  // Lê customAgents.yml atual
  const existingAgents = fs.existsSync(AGENTS_YML)
    ? (yaml.load(fs.readFileSync(AGENTS_YML, 'utf8')) || [])
    : [];
  const existingIds = new Set(existingAgents.map(a => a.id));

  let adicionados = 0;
  let atualizados = 0;
  for (const ag of agentes) {
    const id      = ag.codAge    ?? ag.CodAge;
    const prompt  = ag.txtPromptAge ?? ag.TxtPromptAge;
    const versao  = ag.nomVersaoAge ?? ag.NomVersaoAge ?? '';

    if (!id || !prompt) continue;

    if (existingIds.has(id)) {
      // Agente existente: atualiza prompt e metadados se versão mudou
      const idx = existingAgents.findIndex(a => a.id === id);
      if (idx !== -1 && versao && existingAgents[idx]._version !== versao) {
        existingAgents[idx] = {
          ...existingAgents[idx],
          name:        ag.nomAge    ?? ag.NomAge    ?? id,
          description: ag.desAge    ?? ag.DesAge    ?? existingAgents[idx].description ?? '',
          defaultLLM:  ag.codModeloAge ?? ag.CodModeloAge ?? existingAgents[idx].defaultLLM ?? 'default/universal',
          prompt,
          _version: versao,
        };
        atualizados++;
        console.log(`  ↑  Agente ${id} atualizado → v${versao}`);
      }
    } else {
      existingAgents.push({
        id,
        name:        ag.nomAge    ?? ag.NomAge    ?? id,
        description: ag.desAge    ?? ag.DesAge    ?? '',
        defaultLLM:  ag.codModeloAge ?? ag.CodModeloAge ?? 'default/universal',
        showInChat:  true,
        prompt,
        ...(versao ? { _version: versao } : {}),
      });
      existingIds.add(id);
      adicionados++;
      console.log(`  ✓  Agente ${id} adicionado ao customAgents.yml`);
    }
  }

  if (adicionados > 0 || atualizados > 0) {
    const yml = yaml.dump(existingAgents, { lineWidth: -1, noRefs: true });
    fs.writeFileSync(AGENTS_YML, yml, 'utf8');
  }

  const resumo = [];
  if (adicionados > 0) resumo.push(`${adicionados} novo(s)`);
  if (atualizados > 0) resumo.push(`${atualizados} atualizado(s)`);
  console.log(`  ${resumo.length > 0 ? resumo.join(', ') + ' agente(s)' : 'Nenhuma alteração em agentes'}`);
  return agentes;
}

// ─── Reconstrói agentSettings para MCPs do backend ───────────────────────────
function buildAgentSettings(agentes, capabilities) {
  const agentSettings = {};

  for (const ag of agentes) {
    const id      = ag.codAge    ?? ag.CodAge;
    const txtMcps = ag.txtMcpsAge ?? ag.TxtMcpsAge ?? '';
    const mcpCodes = txtMcps ? txtMcps.split(',').map(s => s.trim()).filter(Boolean) : [];

    if (!id || mcpCodes.length === 0) continue;

    const mcpFunctions = [];
    for (const cod of mcpCodes) {
      const tools = capabilities[cod] ?? [];
      for (const tool of tools) {
        mcpFunctions.push(`mcp_${cod}_${tool}`);
      }
    }

    if (mcpFunctions.length > 0) {
      agentSettings[id] = {
        genericCapabilitySelections: { mcpFunctions },
      };
    }
  }

  return agentSettings;
}

// ─── Main ─────────────────────────────────────────────────────────────────────
async function main() {
  console.log('╔══════════════════════════════════════════╗');
  console.log('║  CVP AgentHub — Sync v1.0                ║');
  console.log('╚══════════════════════════════════════════╝');
  console.log(`API: ${API_BASE}\n`);

  if (!fs.existsSync(SETTINGS_PATH)) {
    console.error(`❌ settings.json não encontrado em:\n   ${SETTINGS_PATH}`);
    console.error('   Copie o settings.template.json e preencha as credenciais antes de sincronizar.');
    process.exit(1);
  }

  const settings = JSON.parse(fs.readFileSync(SETTINGS_PATH, 'utf8'));
  const existingMcpServers = settings['ai-features.mcp.mcpServers'] || {};

  // ── MCPs ──────────────────────────────────────────────────────────────────
  const mcpResult = await syncMcps();

  if (mcpResult !== null) {
    const { registrados, capabilities } = mcpResult;

    // Identifica entradas locais (caminho fora do mcp-cache = configuradas manualmente)
    const locais = {};
    for (const [key, val] of Object.entries(existingMcpServers)) {
      const arg0 = val.args?.[0] ?? '';
      if (!arg0.includes('mcp-cache')) {
        locais[key] = val;
      }
    }

    // Merge: locais + backend (backend sobrescreve se mesmo cod)
    settings['ai-features.mcp.mcpServers'] = { ...locais, ...registrados };

    // ── Agentes ───────────────────────────────────────────────────────────
    const agentes = await syncAgentes(capabilities);

    const novoAgentSettings = buildAgentSettings(agentes, capabilities);
    const existingAgentSettings = settings['ai-features.agentSettings'] || {};

    // Merge: para agentes do backend, atualiza mcpFunctions (adiciona novas, não remove existentes)
    // Preserva configurações manuais (agentDelegation, functions, promptFragments)
    for (const [id, cfg] of Object.entries(novoAgentSettings)) {
      if (!existingAgentSettings[id]) {
        // Agente novo: adiciona completo
        existingAgentSettings[id] = cfg;
        console.log(`  ✓  agentSettings[${id}] configurado (${cfg.genericCapabilitySelections.mcpFunctions.length} tools)`);
      } else {
        // Agente existente: merge de mcpFunctions (adiciona novas sem remover manuais)
        const existing = existingAgentSettings[id].genericCapabilitySelections || {};
        const existingFns = new Set(existing.mcpFunctions || []);
        const newFns = cfg.genericCapabilitySelections.mcpFunctions || [];
        let added = 0;
        for (const fn of newFns) {
          if (!existingFns.has(fn)) {
            existingFns.add(fn);
            added++;
          }
        }
        existingAgentSettings[id].genericCapabilitySelections = {
          ...existing,
          mcpFunctions: Array.from(existingFns),
        };
        if (added > 0) {
          console.log(`  ↑  agentSettings[${id}] atualizado (+${added} tools)`);
        }
      }
    }
    settings['ai-features.agentSettings'] = existingAgentSettings;

    // Salva settings.json
    fs.writeFileSync(SETTINGS_PATH, JSON.stringify(settings, null, 2), 'utf8');

    const totalMcps    = Object.keys(registrados).length;
    const totalLocais  = Object.keys(locais).length;
    console.log(`\n─────────────────────────────────────────`);
    console.log(`MCPs do backend : ${totalMcps}`);
    console.log(`MCPs locais     : ${totalLocais}`);
    console.log(`─────────────────────────────────────────`);
  }

  console.log('\n✅ Sync concluído. Reinicie o Theia para aplicar as mudanças.\n');
}

main().catch(err => {
  console.error(`\n❌ Erro fatal: ${err.message}`);
  process.exit(1);
});
