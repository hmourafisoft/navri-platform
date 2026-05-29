#!/usr/bin/env node
/**
 * MCP Server — Data Discovery (SQL Server, Windows Authentication)
 * Acessa todos os servidores CVP catalogados via autenticação Windows.
 * Somente leitura — nenhuma ferramenta de modificação exposta.
 */

const path = require('path');
const http  = require('http');
const https = require('https');
const THEIA_MODULES = path.resolve(__dirname, '../../theia-app/node_modules');

const { McpServer } = require(path.join(THEIA_MODULES, '@modelcontextprotocol/sdk/dist/cjs/server/mcp.js'));
const { StdioServerTransport } = require(path.join(THEIA_MODULES, '@modelcontextprotocol/sdk/dist/cjs/server/stdio.js'));
const { z } = require(path.join(THEIA_MODULES, 'zod'));
const { execSync } = require('child_process');

const API_BASE = process.env.NAVRI_API_BASE || 'http://servicosstdev.caixavidaeprevidencia.intranet';

function fetchJson(url, timeoutMs = 8000) {
  return new Promise((resolve, reject) => {
    const mod = url.startsWith('https') ? https : http;
    const req = mod.get(url, { timeout: timeoutMs }, res => {
      let body = '';
      res.on('data', d => body += d);
      res.on('end', () => {
        try { resolve(JSON.parse(body)); }
        catch (e) { reject(new Error(`JSON inválido: ${e.message}`)); }
      });
    });
    req.on('error', reject);
    req.on('timeout', () => { req.destroy(); reject(new Error(`Timeout: ${url}`)); });
  });
}

// Extrai array de qualquer wrapper de resposta da API CVP
function unwrap(data) {
  if (Array.isArray(data)) return data;
  if (data?.entidade) return Array.isArray(data.entidade) ? data.entidade : [data.entidade];
  if (data?.Entidade) return Array.isArray(data.Entidade) ? data.Entidade : [data.Entidade];
  if (data?.data)     return Array.isArray(data.data)     ? data.data     : [data.data];
  return [];
}

// ─── Catálogo de Servidores CVP ──────────────────────────────────────────────
const CVP_SERVERS = [
  { id: 'SQLCVP02',         host: 'ISQLCVP02',          port: null, description: 'VENDAS',                   protocol: 'sqlserver' },
  { id: 'SQLCVP03',         host: 'ISQLCVP03',          port: null, description: 'CORP',                     protocol: 'sqlserver' },
  { id: 'SQLCVP04',         host: 'ISQLCVP04',          port: 5000, description: 'SSCPRD2 / Linked Server',  protocol: 'sqlserver' },
  { id: 'SQLCVP05',         host: 'ISQLCVP05',          port: 5000, description: 'ATUARIAL / Linked Server', protocol: 'sqlserver' },
  { id: 'SQLCVP07',         host: 'ISQLCVP07',          port: null, description: 'POSVENDA',                 protocol: 'sqlserver' },
  { id: 'SQLCVP08',         host: 'ISQLCVP08',          port: null, description: 'INTEGRACAO',               protocol: 'sqlserver' },
  { id: 'SQLCVP09',         host: 'ISQLCVP09',          port: null, description: 'SMART',                    protocol: 'sqlserver' },
  { id: 'SQLCVP10',         host: 'ISQLCVP10',          port: null, description: 'BIZAGI',                   protocol: 'sqlserver' },
  { id: 'SQLCVP11',         host: 'ISQLCVP11',          port: null, description: 'SHAREPOINT',               protocol: 'sqlserver' },
  { id: 'SQLCVP12',         host: 'ISQLCVP12',          port: null, description: 'CONTABIL',                 protocol: 'sqlserver' },
  { id: 'SQLCVP13',         host: 'ISQLCVP13',          port: null, description: 'SIGDC',                    protocol: 'sqlserver' },
  { id: 'SQLCVP14_FINANCX', host: 'ISQLCVP14\\FINANCX', port: 5000, description: 'FINANCX / Linked Server',  protocol: 'sqlserver' },
  { id: 'SQLCVP15',         host: 'ISQLCVP15',          port: null, description: 'PROVER',                   protocol: 'sqlserver' },
  { id: 'SQL14_DMCVP',      host: 'SQL14\\DMCVP',       port: null, description: 'Servidor base DWH — DMDB49, DMDB41, DMDB42, SENTINELA', protocol: 'sqlserver' },
  { id: 'SQL15_SEG03',      host: 'SQL15\\SEG03',        port: null, description: 'Segurança / rootbrasil.intranet', protocol: 'sqlserver' },
  { id: 'SQL18_STAGING4',   host: 'SQL18\\STAGING4',     port: 1450, description: 'Staging/Testes',           protocol: 'sqlserver' },
  { id: 'SQL22_STAGING',    host: 'SQL22\\STAGING',      port: null, description: 'rootbrasil.intranet / Staging',  protocol: 'sqlserver' },
  { id: 'SQL23_STAGING2',   host: 'SQL23\\STAGING2',     port: null, description: 'rootbrasil.intranet / Staging2', protocol: 'sqlserver' },
  { id: 'SQL64_SRO',        host: 'SQL64\\SRO',          port: 1460, description: 'SRO',                      protocol: 'sqlserver' },
  { id: 'SQL67_WORKCVP',    host: 'SQL67\\WORKCVP',      port: null, description: 'WORKCVP',                  protocol: 'sqlserver' },
  { id: 'SQL69_BUCC',       host: 'SQL69\\BUCC',         port: null, description: 'BUCC',                     protocol: 'sqlserver' },
  { id: 'SQL72',            host: 'SQL72',               port: null, description: 'SIGDCREPL',                 protocol: 'sqlserver' },
];

function buildConnectionString(host, port) {
  const portSuffix = port ? `,${port}` : '';
  return `Server=${host}${portSuffix};Integrated Security=True;TrustServerCertificate=True;Connection Timeout=10`;
}

// ─── SQL Execution (read-only) ───────────────────────────────────────────────
function runSql(sql, host, port, database = 'master') {
  const ts = new Date().toISOString();
  const preview = sql.replace(/\s+/g, ' ').trim().slice(0, 120);
  process.stderr.write(`[${ts}] [datadiscovery] QUERY → ${host}/${database}: ${preview}${sql.length > 120 ? '…' : ''}\n`);

  const connStr = buildConnectionString(host, port);
  const escapedSql = sql
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "''")
    .replace(/\r?\n/g, ' ');

  const ps = [
    `$ErrorActionPreference = 'Stop'`,
    `$conn = New-Object System.Data.SqlClient.SqlConnection('${connStr};Database=${database}')`,
    `$conn.Open()`,
    `$cmd = $conn.CreateCommand()`,
    `$cmd.CommandTimeout = 30`,
    `$cmd.CommandText = '${escapedSql}'`,
    `$adapter = New-Object System.Data.SqlClient.SqlDataAdapter($cmd)`,
    `$ds = New-Object System.Data.DataSet`,
    `$null = $adapter.Fill($ds)`,
    `$conn.Close()`,
    `if ($ds.Tables.Count -gt 0) { $ds.Tables[0] | ConvertTo-Json -Depth 3 -Compress } else { '[]' }`,
  ].join('; ');

  try {
    const result = execSync(
      `powershell.exe -NoProfile -NonInteractive -Command "${ps}"`,
      { encoding: 'utf8', timeout: 35000, maxBuffer: 10 * 1024 * 1024 }
    );
    const rows = (() => { try { const p = JSON.parse(result.trim()); return Array.isArray(p) ? p.length : 1; } catch { return '?'; } })();
    process.stderr.write(`[${ts}] [datadiscovery] OK — ${rows} linha(s)\n`);
    return { success: true, data: result.trim() };
  } catch (err) {
    const msg = (err.stderr || err.message || String(err)).trim();
    process.stderr.write(`[${ts}] [datadiscovery] ERRO — ${msg.slice(0, 200)}\n`);
    return { success: false, error: msg };
  }
}

function resolveServer(serverId) {
  // 1. Tenta pelo ID catalogado
  const srv = CVP_SERVERS.find(s => s.id === serverId);
  if (srv) return srv;
  // 2. Fallback: aceita "host" ou "host:porta" livre (ex: VMWINDEV019\SRODEV ou VMWINDEV019\SRODEV:1433)
  const match = serverId.match(/^([^:]+?)(?::(\d+))?$/);
  if (match) {
    return { id: serverId, host: match[1], port: match[2] ? parseInt(match[2]) : null, description: 'Servidor ad-hoc', protocol: 'sqlserver' };
  }
  return null;
}

function formatError(serverId, err) {
  return `Erro ao acessar ${serverId}: ${err}`;
}

// ─── MCP Server ──────────────────────────────────────────────────────────────
const server = new McpServer({
  name:    'cvp-datadiscovery',
  version: '1.1.0',
});

// Tool: list_servers
server.registerTool(
  'list_servers',
  {
    description: `Lista todos os servidores SQL Server CVP disponíveis para exploração.
IMPORTANTE: sempre use o campo "connection_host" (e não o "id") ao referenciar servidores — é o valor correto para conexão e para criar Data Functions.
Exemplo correto: server_id = "SQL14\\DMCVP"   ← connection_host
Exemplo errado:  server_id = "SQL14_DMCVP"    ← id interno, não use para conexão
A lista é obtida em tempo real da API de Data Discovery (com fallback para catálogo local).`,
    inputSchema: {},
  },
  async () => {
    const ts = new Date().toISOString();
    process.stderr.write(`[${ts}] [datadiscovery] TOOL: list_servers\n`);

    // Tenta buscar servidores da API de runs (sempre atualizado)
    try {
      const data = await fetchJson(`${API_BASE}/api/sentinela/data-discovery/runs`);
      const runs = unwrap(data);

      if (runs.length > 0) {
        // API retorna: { id, nome, servidorInstancia, status, executadoPor, ... }
        // Agrupa por "nome" mantendo o run com status "Concluída" (se houver)
        const byNome = {};
        for (const run of runs) {
          const nome     = run.nome ?? run.Nome;
          const instancia = run.servidorInstancia ?? run.ServidorInstancia;
          const status   = run.status ?? run.Status ?? '';
          if (!nome || !instancia) continue;
          // Prefere run Concluída; se já tem um Concluída, não sobrescreve
          if (!byNome[nome] || (status === 'Concluída' && byNome[nome].status !== 'Concluída')) {
            byNome[nome] = { ...run, status };
          }
        }

        const servers = [];
        for (const [nome, run] of Object.entries(byNome)) {
          const instancia = (run.servidorInstancia ?? run.ServidorInstancia ?? '').trim();
          if (!instancia) continue;

          // Porta usa vírgula no formato SQL Server: HOST,PORTA
          // Se o trecho após a vírgula NÃO for numérico, é dado sujo — ignora a vírgula
          let cleanHost = instancia;
          let apiPort   = null;
          const commaIdx = instancia.lastIndexOf(',');
          if (commaIdx > -1) {
            const afterComma = instancia.slice(commaIdx + 1).trim();
            if (/^\d+$/.test(afterComma)) {
              cleanHost = instancia.slice(0, commaIdx).trim();
              apiPort   = parseInt(afterComma);
            } else {
              cleanHost = instancia.slice(0, commaIdx).trim(); // remove sufixo inválido
            }
          }

          // Cruza com catálogo local para normalizar case e obter description
          const catalogEntry = CVP_SERVERS.find(s =>
            s.host.toLowerCase() === cleanHost.toLowerCase()
          );

          servers.push({
            connection_host: catalogEntry?.host ?? cleanHost,  // ← USE ESTE como server_id
            port:            apiPort ?? catalogEntry?.port ?? 1433,
            nome:            nome.trim().replace(/,+$/, ''),    // sanitiza nome
            description:     catalogEntry?.description ?? '',
            last_run_status: run.status,
          });
        }

        // Ordena: Concluída primeiro, depois alfabético
        servers.sort((a, b) => {
          if (a.last_run_status === 'Concluída' && b.last_run_status !== 'Concluída') return -1;
          if (b.last_run_status === 'Concluída' && a.last_run_status !== 'Concluída') return 1;
          return a.nome.localeCompare(b.nome);
        });

        if (servers.length > 0) {
          process.stderr.write(`[${ts}] [datadiscovery] list_servers: ${servers.length} servidores via API\n`);
          const note = '// IMPORTANTE: use o campo "connection_host" como server_id em todas as outras ferramentas.\n';
          return { content: [{ type: 'text', text: note + JSON.stringify(servers, null, 2) }] };
        }
      }
    } catch (e) {
      process.stderr.write(`[${ts}] [datadiscovery] list_servers: API indisponível (${e.message}), usando catálogo local\n`);
    }

    // Fallback: catálogo local hardcoded
    const rows = CVP_SERVERS.map(s => ({
      connection_host: s.host,   // ← USE ESTE para server_id em todas as tools
      port:            s.port || 1433,
      description:     s.description,
      _catalog_id:     s.id,     // apenas referência interna
    }));
    const note = '// IMPORTANTE: use "connection_host" como server_id em todas as outras ferramentas.\n// (fonte: catálogo local — API indisponível)\n';
    return { content: [{ type: 'text', text: note + JSON.stringify(rows, null, 2) }] };
  }
);

// Tool: explore_databases
server.registerTool(
  'explore_databases',
  {
    description: 'Lista todos os bancos de dados disponíveis em um servidor CVP.',
    inputSchema: {
      server_id: z.string().describe('Use o valor "connection_host" retornado por list_servers (ex: "SQL14\\DMCVP", "ISQLCVP02"). Para servidores ad-hoc, passe o host diretamente (ex: "VMWINDEV019\\SRODEV")'),
    },
  },
  async ({ server_id }) => {
    const srv = resolveServer(server_id);
    if (!srv) return { content: [{ type: 'text', text: `Servidor '${server_id}' não encontrado. Use list_servers para ver os IDs disponíveis.` }], isError: true };

    const result = runSql(
      `SELECT name, state_desc, recovery_model_desc, create_date FROM sys.databases WHERE state = 0 ORDER BY name`,
      srv.host, srv.port, 'master'
    );
    if (result.success) return { content: [{ type: 'text', text: result.data || '[]' }] };
    return { content: [{ type: 'text', text: formatError(server_id, result.error) }], isError: true };
  }
);

// Tool: explore_schemas
server.registerTool(
  'explore_schemas',
  {
    description: 'Lista os schemas disponíveis em um banco de dados de um servidor CVP.',
    inputSchema: {
      server_id: z.string().describe('Use o valor "connection_host" retornado por list_servers (ex: "SQL14\\DMCVP", "ISQLCVP02"). Para servidores ad-hoc, passe o host diretamente (ex: "VMWINDEV019\\SRODEV")'),
      database:  z.string().describe('Nome do banco de dados'),
    },
  },
  async ({ server_id, database }) => {
    const srv = resolveServer(server_id);
    if (!srv) return { content: [{ type: 'text', text: `Servidor '${server_id}' não encontrado.` }], isError: true };

    const result = runSql(
      `SELECT s.name AS schema_name, p.name AS owner FROM sys.schemas s JOIN sys.database_principals p ON s.principal_id = p.principal_id ORDER BY s.name`,
      srv.host, srv.port, database
    );
    if (result.success) return { content: [{ type: 'text', text: result.data || '[]' }] };
    return { content: [{ type: 'text', text: formatError(server_id, result.error) }], isError: true };
  }
);

// Tool: explore_tables
server.registerTool(
  'explore_tables',
  {
    description: 'Lista tabelas e views de um banco/schema em um servidor CVP. Pode filtrar por palavra-chave no nome. Use limit e offset para paginar em bancos grandes.',
    inputSchema: {
      server_id: z.string().describe('Use o valor "connection_host" retornado por list_servers (ex: "SQL14\\DMCVP", "ISQLCVP02"). Para servidores ad-hoc, passe o host diretamente (ex: "VMWINDEV019\\SRODEV")'),
      database:  z.string().describe('Nome do banco de dados'),
      schema:    z.string().optional().describe('Schema (padrão: dbo)'),
      keyword:   z.string().optional().describe('Filtro opcional por palavra-chave no nome do objeto'),
      type:      z.enum(['TABLE', 'VIEW', 'ALL']).optional().describe('Tipo de objeto: TABLE, VIEW ou ALL (padrão: ALL)'),
      limit:     z.number().optional().describe('Máximo de objetos a retornar (padrão: 100). Use para paginar bancos grandes.'),
      offset:    z.number().optional().describe('Pular os primeiros N objetos (padrão: 0). Use com limit para paginar.'),
    },
  },
  async ({ server_id, database, schema, keyword, type, limit, offset }) => {
    const srv = resolveServer(server_id);
    if (!srv) return { content: [{ type: 'text', text: `Servidor '${server_id}' não encontrado.` }], isError: true };

    const s = schema || 'dbo';
    const objectType = type || 'ALL';
    const pageSize = Math.min(limit ?? 100, 200);
    const pageOffset = offset ?? 0;
    const kwFilter = keyword ? `AND TABLE_NAME LIKE '%${keyword.replace(/'/g, "''")}%'` : '';
    const typeFilter = objectType === 'ALL' ? '' :
                       objectType === 'TABLE' ? `AND TABLE_TYPE = 'BASE TABLE'` :
                       `AND TABLE_TYPE = 'VIEW'`;

    const countSql = `SELECT COUNT(*) AS total FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA = '${s}' ${typeFilter} ${kwFilter}`;
    const countResult = runSql(countSql, srv.host, srv.port, database);
    const total = countResult.success ? JSON.parse(countResult.data)[0]?.total ?? '?' : '?';

    const sql = `SELECT TABLE_SCHEMA, TABLE_NAME, TABLE_TYPE FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA = '${s}' ${typeFilter} ${kwFilter} ORDER BY TABLE_TYPE, TABLE_NAME OFFSET ${pageOffset} ROWS FETCH NEXT ${pageSize} ROWS ONLY`;
    const result = runSql(sql, srv.host, srv.port, database);
    if (result.success) {
      const header = `// Total: ${total} objetos | Exibindo: ${pageOffset + 1}–${pageOffset + pageSize} | Para próxima página use offset: ${pageOffset + pageSize}\n`;
      return { content: [{ type: 'text', text: header + (result.data || '[]') }] };
    }
    return { content: [{ type: 'text', text: formatError(server_id, result.error) }], isError: true };
  }
);

// Tool: explore_columns
server.registerTool(
  'explore_columns',
  {
    description: 'Lista as colunas de uma tabela ou view específica com tipos, nullable e tamanhos.',
    inputSchema: {
      server_id:  z.string().describe('Use o valor "connection_host" retornado por list_servers (ex: "SQL14\\DMCVP", "ISQLCVP02"). Para servidores ad-hoc, passe o host diretamente (ex: "VMWINDEV019\\SRODEV")'),
      database:   z.string().describe('Nome do banco de dados'),
      table_name: z.string().describe('Nome da tabela ou view'),
      schema:     z.string().optional().describe('Schema (padrão: dbo)'),
    },
  },
  async ({ server_id, database, table_name, schema }) => {
    const srv = resolveServer(server_id);
    if (!srv) return { content: [{ type: 'text', text: `Servidor '${server_id}' não encontrado.` }], isError: true };

    const s = schema || 'dbo';
    const sql = `SELECT COLUMN_NAME, DATA_TYPE, IS_NULLABLE, CHARACTER_MAXIMUM_LENGTH, NUMERIC_PRECISION, NUMERIC_SCALE, COLUMN_DEFAULT FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = '${s}' AND TABLE_NAME = '${table_name.replace(/'/g, "''")}' ORDER BY ORDINAL_POSITION`;
    const result = runSql(sql, srv.host, srv.port, database);
    if (result.success) return { content: [{ type: 'text', text: result.data || '[]' }] };
    return { content: [{ type: 'text', text: formatError(server_id, result.error) }], isError: true };
  }
);

// Tool: search_objects
server.registerTool(
  'search_objects',
  {
    description: 'Busca tabelas, views, procedures e functions por palavra-chave em todos os schemas de um banco. Útil para descobrir onde ficam os dados de um domínio de negócio.',
    inputSchema: {
      server_id: z.string().describe('Use o valor "connection_host" retornado por list_servers (ex: "SQL14\\DMCVP", "ISQLCVP02"). Para servidores ad-hoc, passe o host diretamente (ex: "VMWINDEV019\\SRODEV")'),
      database:  z.string().describe('Nome do banco de dados'),
      keyword:   z.string().describe('Palavra-chave para buscar (ex: VENDA, APOLICE, CLIENTE, PAGAMENTO)'),
    },
  },
  async ({ server_id, database, keyword }) => {
    const srv = resolveServer(server_id);
    if (!srv) return { content: [{ type: 'text', text: `Servidor '${server_id}' não encontrado.` }], isError: true };

    const kw = keyword.replace(/'/g, "''").toUpperCase();
    const sql = `
      SELECT 'TABLE/VIEW' AS object_type, TABLE_SCHEMA AS schema_name, TABLE_NAME AS object_name, TABLE_TYPE AS detail
      FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME LIKE '%${kw}%'
      UNION ALL
      SELECT 'ROUTINE', ROUTINE_SCHEMA, ROUTINE_NAME, ROUTINE_TYPE
      FROM INFORMATION_SCHEMA.ROUTINES WHERE ROUTINE_NAME LIKE '%${kw}%'
      ORDER BY object_type, schema_name, object_name
    `;
    const result = runSql(sql, srv.host, srv.port, database);
    if (result.success) return { content: [{ type: 'text', text: result.data || '[]' }] };
    return { content: [{ type: 'text', text: formatError(server_id, result.error) }], isError: true };
  }
);

// Tool: sample_data
server.registerTool(
  'sample_data',
  {
    description: 'Retorna uma amostra de dados (TOP 20 linhas) de uma tabela ou view. Use para entender o conteúdo e formato dos dados. SOMENTE LEITURA.',
    inputSchema: {
      server_id:  z.string().describe('Use o valor "connection_host" retornado por list_servers (ex: "SQL14\\DMCVP", "ISQLCVP02"). Para servidores ad-hoc, passe o host diretamente (ex: "VMWINDEV019\\SRODEV")'),
      database:   z.string().describe('Nome do banco de dados'),
      table_name: z.string().describe('Nome da tabela ou view'),
      schema:     z.string().optional().describe('Schema (padrão: dbo)'),
      rows:       z.number().optional().describe('Número de linhas (padrão: 20, máximo: 100)'),
    },
  },
  async ({ server_id, database, table_name, schema, rows }) => {
    const srv = resolveServer(server_id);
    if (!srv) return { content: [{ type: 'text', text: `Servidor '${server_id}' não encontrado.` }], isError: true };

    const s = schema || 'dbo';
    const n = Math.min(rows || 20, 100);
    const sql = `SELECT TOP ${n} * FROM [${s}].[${table_name.replace(/]/g, ']]')}]`;
    const result = runSql(sql, srv.host, srv.port, database);
    if (result.success) return { content: [{ type: 'text', text: result.data || '[]' }] };
    return { content: [{ type: 'text', text: formatError(server_id, result.error) }], isError: true };
  }
);

// Tool: get_object_definition
server.registerTool(
  'get_object_definition',
  {
    description: 'Retorna o SQL de criação de uma view, procedure ou function (OBJECT_DEFINITION). Útil para entender a lógica de negócio encapsulada num objeto.',
    inputSchema: {
      server_id:   z.string().describe('Use o valor "connection_host" retornado por list_servers (ex: "SQL14\\DMCVP", "ISQLCVP02"). Para servidores ad-hoc, passe o host diretamente (ex: "VMWINDEV019\\SRODEV")'),
      database:    z.string().describe('Nome do banco de dados'),
      object_name: z.string().describe('Nome do objeto (view, procedure, function)'),
      schema:      z.string().optional().describe('Schema (padrão: dbo)'),
    },
  },
  async ({ server_id, database, object_name, schema }) => {
    const srv = resolveServer(server_id);
    if (!srv) return { content: [{ type: 'text', text: `Servidor '${server_id}' não encontrado.` }], isError: true };

    const s = schema || 'dbo';
    const sql = `SELECT OBJECT_DEFINITION(OBJECT_ID('[${s}].[${object_name.replace(/]/g, ']]')}]')) AS definition, OBJECTPROPERTY(OBJECT_ID('[${s}].[${object_name.replace(/]/g, ']]')}]'), 'ObjectType') AS object_type`;
    const result = runSql(sql, srv.host, srv.port, database);
    if (result.success) return { content: [{ type: 'text', text: result.data || '[]' }] };
    return { content: [{ type: 'text', text: formatError(server_id, result.error) }], isError: true };
  }
);

// Tool: query_sql (somente leitura — apenas SELECT)
server.registerTool(
  'query_sql',
  {
    description: 'Executa uma query SELECT livre em qualquer servidor/banco CVP. Use para exploração avançada quando as outras ferramentas não forem suficientes. SOMENTE SELECT — qualquer outro comando será rejeitado.',
    inputSchema: {
      server_id: z.string().describe('Use o valor "connection_host" retornado por list_servers (ex: "SQL14\\DMCVP", "ISQLCVP02"). Para servidores ad-hoc, passe o host diretamente (ex: "VMWINDEV019\\SRODEV")'),
      database:  z.string().describe('Nome do banco de dados'),
      sql:       z.string().describe('Query SELECT a executar — somente leitura'),
    },
  },
  async ({ server_id, database, sql }) => {
    const srv = resolveServer(server_id);
    if (!srv) return { content: [{ type: 'text', text: `Servidor '${server_id}' não encontrado.` }], isError: true };

    // Validação: somente SELECT
    const normalized = sql.trim().toUpperCase().replace(/\s+/g, ' ');
    const forbidden = ['INSERT ', 'UPDATE ', 'DELETE ', 'DROP ', 'CREATE ', 'ALTER ', 'TRUNCATE ', 'EXEC ', 'EXECUTE ', 'MERGE '];
    const found = forbidden.find(kw => normalized.startsWith(kw) || normalized.includes(` ${kw}`));
    if (found) {
      return { content: [{ type: 'text', text: `Operação bloqueada: '${found.trim()}' não é permitido neste MCP. Use apenas SELECT.` }], isError: true };
    }

    const result = runSql(sql, srv.host, srv.port, database);
    if (result.success) return { content: [{ type: 'text', text: result.data || '[]' }] };
    return { content: [{ type: 'text', text: formatError(server_id, result.error) }], isError: true };
  }
);

// Tool: discover_relationships
server.registerTool(
  'discover_relationships',
  {
    description: `Analisa semanticamente as colunas de todas as tabelas de um banco e descobre prováveis relacionamentos entre elas — mesmo sem chaves estrangeiras.
Funciona em 2 passos internos:
  1. Busca todas as colunas de todas as tabelas (INFORMATION_SCHEMA.COLUMNS)
  2. Agrupa por nome de coluna e calcula score de relacionamento por similaridade de nome, tipo e padrão semântico
Retorna uma lista de grupos de tabelas relacionadas com score de confiança.
Use min_score para filtrar (0.0 a 1.0 — padrão 0.5). Use schema para restringir o escopo.`,
    inputSchema: {
      server_id:  z.string().describe('Use o valor "connection_host" retornado por list_servers (ex: "SQL14\\DMCVP", "ISQLCVP02"). Para servidores ad-hoc, passe o host diretamente (ex: "VMWINDEV019\\SRODEV")'),
      database:   z.string().describe('Nome do banco de dados'),
      schema:     z.string().optional().describe('Schema (padrão: dbo)'),
      min_score:  z.number().optional().describe('Score mínimo de confiança 0.0–1.0 (padrão: 0.5)'),
      keyword:    z.string().optional().describe('Filtrar apenas tabelas cujo nome contenha esta palavra-chave'),
      max_groups: z.number().optional().describe('Máximo de grupos a retornar (padrão: 50)'),
    },
  },
  async ({ server_id, database, schema, min_score, keyword, max_groups }) => {
    const srv = resolveServer(server_id);
    if (!srv) return { content: [{ type: 'text', text: `Servidor '${server_id}' não encontrado.` }], isError: true };

    const s = schema || 'dbo';
    const minScore = min_score ?? 0.5;
    const maxGroups = max_groups ?? 50;
    const kwFilter = keyword ? `AND t.TABLE_NAME LIKE '%${keyword.replace(/'/g, "''")}%'` : '';

    // Passo 1: buscar todas as colunas do banco
    const colSql = `
      SELECT
        c.TABLE_NAME,
        c.COLUMN_NAME,
        c.DATA_TYPE,
        c.IS_NULLABLE,
        c.CHARACTER_MAXIMUM_LENGTH,
        c.NUMERIC_PRECISION
      FROM INFORMATION_SCHEMA.COLUMNS c
      INNER JOIN INFORMATION_SCHEMA.TABLES t
        ON t.TABLE_NAME = c.TABLE_NAME AND t.TABLE_SCHEMA = c.TABLE_SCHEMA
      WHERE c.TABLE_SCHEMA = '${s}'
        AND t.TABLE_TYPE = 'BASE TABLE'
        ${kwFilter}
      ORDER BY c.TABLE_NAME, c.ORDINAL_POSITION
    `;
    const colResult = runSql(colSql, srv.host, srv.port, database);
    if (!colResult.success) return { content: [{ type: 'text', text: colResult.error }], isError: true };

    let columns;
    try { columns = JSON.parse(colResult.data); } catch(e) { return { content: [{ type: 'text', text: 'Erro ao parsear colunas: ' + e.message }], isError: true }; }

    if (!columns || columns.length === 0) return { content: [{ type: 'text', text: 'Nenhuma coluna encontrada.' }] };

    // Passo 2: agrupar por nome de coluna normalizado e calcular score
    const SEMANTIC_PATTERNS = [
      /^(id|cod|codigo|code|key|chave)(_|$)/i,
      /(_id|_cod|_codigo|_code|_key|_chave)$/i,
      /^(cpf|cnpj|rg|matricula|protocolo|numero|num|nr|no)(_|$)/i,
      /(_cpf|_cnpj|_rg|_matricula|_protocolo|_numero|_num|_nr)$/i,
      /^(dt|data|date|dta)(_|$)/i,
      /(_dt|_data|_date|_dta)$/i,
      /^(cd|ds|nm|vl|qt|fl|tp|sg)(_|$)/i,
    ];

    const normalize = (name) => name.toLowerCase().replace(/[\s_-]+/g, '_');

    // Mapa: coluna_normalizada -> [{ table, column, data_type }]
    const colMap = {};
    for (const row of columns) {
      const normCol = normalize(row.COLUMN_NAME);
      if (!colMap[normCol]) colMap[normCol] = [];
      colMap[normCol].push({ table: row.TABLE_NAME, column: row.COLUMN_NAME, type: row.DATA_TYPE });
    }

    // Calcular score por coluna compartilhada
    const relationships = [];
    for (const [normCol, entries] of Object.entries(colMap)) {
      if (entries.length < 2) continue; // coluna aparece em só 1 tabela — sem relacionamento

      const tables = [...new Set(entries.map(e => e.table))];
      if (tables.length < 2) continue;

      // Score base: quantas tabelas compartilham esta coluna
      let score = Math.min(0.3 + (tables.length - 2) * 0.05, 0.5);

      // Bônus: padrão semântico de chave/identificador
      if (SEMANTIC_PATTERNS.some(p => p.test(normCol))) score += 0.3;

      // Bônus: tipos de dados consistentes entre as tabelas
      const types = [...new Set(entries.map(e => e.type))];
      if (types.length === 1) score += 0.2;
      else if (types.length === 2) score += 0.1;

      // Bônus: nome contém identificadores clássicos
      if (/id$|^id_|_id_|codigo|_cod_|^cod_/.test(normCol)) score += 0.1;

      score = Math.min(score, 1.0);
      if (score < minScore) continue;

      relationships.push({
        coluna_compartilhada: normCol,
        exemplo_nome_original: entries[0].column,
        tipos_de_dado: types,
        score: Math.round(score * 100) / 100,
        qtd_tabelas: tables.length,
        tabelas: tables,
      });
    }

    // Ordenar por score desc, limitar
    relationships.sort((a, b) => b.score - a.score || b.qtd_tabelas - a.qtd_tabelas);
    const top = relationships.slice(0, maxGroups);

    // Montar sumário legível
    const summary = {
      banco: database,
      schema: s,
      total_tabelas_analisadas: [...new Set(columns.map(c => c.TABLE_NAME))].length,
      total_colunas_analisadas: columns.length,
      total_grupos_relacionamento: relationships.length,
      min_score_aplicado: minScore,
      grupos_retornados: top.length,
      relacionamentos: top,
    };

    return { content: [{ type: 'text', text: JSON.stringify(summary, null, 2) }] };
  }
);

// ─── Start ───────────────────────────────────────────────────────────────────
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  process.stderr.write('MCP Data Discovery CVP iniciado\n');
}

main().catch(err => {
  process.stderr.write(`Erro fatal: ${err.message}\n`);
  process.exit(1);
});
