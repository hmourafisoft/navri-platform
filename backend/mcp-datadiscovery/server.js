#!/usr/bin/env node
/**
 * MCP Server — Data Discovery (SQL Server, Windows Authentication)
 * Acessa todos os servidores CVP catalogados via autenticação Windows.
 * Somente leitura — nenhuma ferramenta de modificação exposta.
 */

const path = require('path');
const THEIA_MODULES = path.resolve(__dirname, '../../theia-app/node_modules');

const { McpServer } = require(path.join(THEIA_MODULES, '@modelcontextprotocol/sdk/dist/cjs/server/mcp.js'));
const { StdioServerTransport } = require(path.join(THEIA_MODULES, '@modelcontextprotocol/sdk/dist/cjs/server/stdio.js'));
const { z } = require(path.join(THEIA_MODULES, 'zod'));
const { execSync } = require('child_process');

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
    return { success: true, data: result.trim() };
  } catch (err) {
    return { success: false, error: (err.stderr || err.message || String(err)).trim() };
  }
}

function resolveServer(serverId) {
  const srv = CVP_SERVERS.find(s => s.id === serverId);
  if (!srv) return null;
  return srv;
}

function formatError(serverId, err) {
  return `Erro ao acessar ${serverId}: ${err}`;
}

// ─── MCP Server ──────────────────────────────────────────────────────────────
const server = new McpServer({
  name:    'cvp-datadiscovery',
  version: '1.0.0',
});

// Tool: list_servers
server.registerTool(
  'list_servers',
  {
    description: 'Lista todos os servidores SQL Server CVP conhecidos com seus IDs, hosts, portas e descrições de domínio. Use como ponto de partida para qualquer exploração.',
    inputSchema: {},
  },
  async () => {
    const rows = CVP_SERVERS.map(s => ({
      id:          s.id,
      host:        s.host,
      port:        s.port || 1433,
      description: s.description,
      protocol:    s.protocol,
    }));
    return { content: [{ type: 'text', text: JSON.stringify(rows, null, 2) }] };
  }
);

// Tool: explore_databases
server.registerTool(
  'explore_databases',
  {
    description: 'Lista todos os bancos de dados disponíveis em um servidor CVP.',
    inputSchema: {
      server_id: z.string().describe('ID do servidor (use list_servers para ver os IDs disponíveis)'),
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
      server_id: z.string().describe('ID do servidor'),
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
    description: 'Lista tabelas e views de um banco/schema em um servidor CVP. Pode filtrar por palavra-chave no nome.',
    inputSchema: {
      server_id: z.string().describe('ID do servidor'),
      database:  z.string().describe('Nome do banco de dados'),
      schema:    z.string().optional().describe('Schema (padrão: dbo)'),
      keyword:   z.string().optional().describe('Filtro opcional por palavra-chave no nome do objeto'),
      type:      z.enum(['TABLE', 'VIEW', 'ALL']).optional().describe('Tipo de objeto: TABLE, VIEW ou ALL (padrão: ALL)'),
    },
  },
  async ({ server_id, database, schema, keyword, type }) => {
    const srv = resolveServer(server_id);
    if (!srv) return { content: [{ type: 'text', text: `Servidor '${server_id}' não encontrado.` }], isError: true };

    const s = schema || 'dbo';
    const objectType = type || 'ALL';
    const kwFilter = keyword ? `AND TABLE_NAME LIKE '%${keyword.replace(/'/g, "''")}%'` : '';
    const typeFilter = objectType === 'ALL' ? '' :
                       objectType === 'TABLE' ? `AND TABLE_TYPE = 'BASE TABLE'` :
                       `AND TABLE_TYPE = 'VIEW'`;

    const sql = `SELECT TABLE_SCHEMA, TABLE_NAME, TABLE_TYPE FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA = '${s}' ${typeFilter} ${kwFilter} ORDER BY TABLE_TYPE, TABLE_NAME`;
    const result = runSql(sql, srv.host, srv.port, database);
    if (result.success) return { content: [{ type: 'text', text: result.data || '[]' }] };
    return { content: [{ type: 'text', text: formatError(server_id, result.error) }], isError: true };
  }
);

// Tool: explore_columns
server.registerTool(
  'explore_columns',
  {
    description: 'Lista as colunas de uma tabela ou view específica com tipos, nullable e tamanhos.',
    inputSchema: {
      server_id:  z.string().describe('ID do servidor'),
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
      server_id: z.string().describe('ID do servidor'),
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
      server_id:  z.string().describe('ID do servidor'),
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
      server_id:   z.string().describe('ID do servidor'),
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
      server_id: z.string().describe('ID do servidor (use list_servers para ver os IDs disponíveis)'),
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
