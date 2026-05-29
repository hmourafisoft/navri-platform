#!/usr/bin/env node
/**
 * MCP Server — SQL Server (Windows Authentication)
 * Conecta ao SQL14\dmcvp via autenticação Windows (Integrated Security).
 * Expõe ferramentas para o Architect agent consultar e modificar o Sentinela.
 */

const path = require('path');
const THEIA_MODULES = path.resolve(__dirname, '../../theia-app/node_modules');

const { McpServer } = require(path.join(THEIA_MODULES, '@modelcontextprotocol/sdk/dist/cjs/server/mcp.js'));
const { StdioServerTransport } = require(path.join(THEIA_MODULES, '@modelcontextprotocol/sdk/dist/cjs/server/stdio.js'));
const { z } = require(path.join(THEIA_MODULES, 'zod'));
const { execSync } = require('child_process');

// ─── Configuration ──────────────────────────────────────────────────────────
const DEFAULT_SERVER   = 'SQL14\\dmcvp';
const DEFAULT_DATABASE = 'SENTINELA';

// ─── SQL Execution via PowerShell (Windows Auth) ────────────────────────────
function buildPsScript(sql, database, server) {
  // Escape single quotes for PowerShell string and SQL
  const escapedSql = sql
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "''")
    .replace(/\r?\n/g, ' ');
  return [
    `$ErrorActionPreference = 'Stop'`,
    `$conn = New-Object System.Data.SqlClient.SqlConnection('Server=${server};Database=${database};Integrated Security=True;TrustServerCertificate=True;Connection Timeout=30')`,
    `$conn.Open()`,
    `$cmd = $conn.CreateCommand()`,
    `$cmd.CommandTimeout = 120`,
    `$cmd.CommandText = '${escapedSql}'`,
    `$adapter = New-Object System.Data.SqlClient.SqlDataAdapter($cmd)`,
    `$ds = New-Object System.Data.DataSet`,
    `$null = $adapter.Fill($ds)`,
    `$conn.Close()`,
    `if ($ds.Tables.Count -gt 0) { $ds.Tables[0] | ConvertTo-Json -Depth 3 -Compress } else { '[]' }`,
  ].join('; ');
}

function buildPsNonQuery(sql, database, server) {
  const escapedSql = sql
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "''")
    .replace(/\r?\n/g, ' ');
  return [
    `$ErrorActionPreference = 'Stop'`,
    `$conn = New-Object System.Data.SqlClient.SqlConnection('Server=${server};Database=${database};Integrated Security=True;TrustServerCertificate=True;Connection Timeout=30')`,
    `$conn.Open()`,
    `$cmd = $conn.CreateCommand()`,
    `$cmd.CommandTimeout = 120`,
    `$cmd.CommandText = '${escapedSql}'`,
    `$rows = $cmd.ExecuteNonQuery()`,
    `$conn.Close()`,
    `Write-Output "OK: $rows linha(s) afetada(s)"`,
  ].join('; ');
}

function runSql(sql, database = DEFAULT_DATABASE, server = DEFAULT_SERVER) {
  const ts = new Date().toISOString();
  const preview = sql.replace(/\s+/g, ' ').trim().slice(0, 120);
  process.stderr.write(`[${ts}] [sentinela] QUERY → ${server}/${database}: ${preview}${sql.length > 120 ? '…' : ''}\n`);
  try {
    const ps = buildPsScript(sql, database, server);
    const result = execSync(
      `powershell.exe -NoProfile -NonInteractive -Command "${ps}"`,
      { encoding: 'utf8', timeout: 150000, maxBuffer: 10 * 1024 * 1024 }
    );
    const rows = (() => { try { const p = JSON.parse(result.trim()); return Array.isArray(p) ? p.length : 1; } catch { return '?'; } })();
    process.stderr.write(`[${ts}] [sentinela] OK — ${rows} linha(s)\n`);
    return { success: true, data: result.trim() };
  } catch (err) {
    const msg = (err.stderr || err.message || String(err)).trim();
    process.stderr.write(`[${ts}] [sentinela] ERRO — ${msg.slice(0, 200)}\n`);
    return { success: false, error: msg };
  }
}

function runSqlNonQuery(sql, database = DEFAULT_DATABASE, server = DEFAULT_SERVER) {
  const ts = new Date().toISOString();
  const preview = sql.replace(/\s+/g, ' ').trim().slice(0, 120);
  process.stderr.write(`[${ts}] [sentinela] EXECUTE → ${server}/${database}: ${preview}${sql.length > 120 ? '…' : ''}\n`);
  try {
    const ps = buildPsNonQuery(sql, database, server);
    const result = execSync(
      `powershell.exe -NoProfile -NonInteractive -Command "${ps}"`,
      { encoding: 'utf8', timeout: 150000 }
    );
    process.stderr.write(`[${ts}] [sentinela] OK — ${result.trim()}\n`);
    return { success: true, message: result.trim() };
  } catch (err) {
    const msg = (err.stderr || err.message || String(err)).trim();
    process.stderr.write(`[${ts}] [sentinela] ERRO — ${msg.slice(0, 200)}\n`);
    return { success: false, error: msg };
  }
}

// ─── MCP Server ─────────────────────────────────────────────────────────────
const server = new McpServer({
  name:    'sentinela-sqlserver',
  version: '1.0.0',
});

// Tool: query_sql
server.registerTool(
  'query_sql',
  {
    description: 'Executa uma query SELECT no SQL Server (SQL14\\dmcvp) com autenticação Windows. Use para explorar tabelas, views e dados do Sentinela e dos data warehouses.',
    inputSchema: {
      sql:      z.string().describe('Query SQL SELECT a executar'),
      database: z.string().optional().describe('Banco de dados (padrão: SENTINELA). Outros: DMDB49, DMDB41, DMDB42, master'),
      server:   z.string().optional().describe('Servidor SQL (padrão: SQL14\\dmcvp)'),
    },
  },
  async ({ sql, database, server: srv }) => {
    const result = runSql(sql, database || DEFAULT_DATABASE, srv || DEFAULT_SERVER);
    if (result.success) {
      return { content: [{ type: 'text', text: result.data || '[]' }] };
    }
    return { content: [{ type: 'text', text: `ERRO: ${result.error}` }], isError: true };
  }
);

// Tool: execute_sql
server.registerTool(
  'execute_sql',
  {
    description: '⚠️ MODIFICAÇÃO NO BANCO — Executa DDL ou DML no SQL Server (CREATE VIEW, INSERT, UPDATE, DELETE). Esta ferramenta ALTERA dados. Só chame após o usuário ter aprovado explicitamente o SQL no chat.',
    inputSchema: {
      sql:      z.string().describe('⚠️ SQL que MODIFICA o banco (CREATE VIEW / INSERT / UPDATE / DELETE) — o usuário deve ter aprovado este SQL no chat antes desta chamada'),
      database: z.string().optional().describe('Banco de dados onde executar (padrão: SENTINELA). Para views: DMDB49'),
      server:   z.string().optional().describe('Servidor SQL (padrão: SQL14\\dmcvp)'),
    },
  },
  async ({ sql, database, server: srv }) => {
    const result = runSqlNonQuery(sql, database || DEFAULT_DATABASE, srv || DEFAULT_SERVER);
    if (result.success) {
      return { content: [{ type: 'text', text: result.message }] };
    }
    return { content: [{ type: 'text', text: `ERRO: ${result.error}` }], isError: true };
  }
);

// Tool: list_tables
server.registerTool(
  'list_tables',
  {
    description: 'Lista tabelas e views de um banco de dados e schema no SQL Server.',
    inputSchema: {
      database: z.string().describe('Banco de dados (ex: SENTINELA, DMDB49, DMDB41, DMDB42)'),
      schema:   z.string().optional().describe('Schema SQL (padrão: dbo)'),
      server:   z.string().optional().describe('Servidor SQL (padrão: SQL14\\dmcvp)'),
    },
  },
  async ({ database, schema, server: srv }) => {
    const s = schema || 'dbo';
    const sql = `SELECT TABLE_SCHEMA, TABLE_NAME, TABLE_TYPE FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA = '${s}' ORDER BY TABLE_TYPE, TABLE_NAME`;
    const result = runSql(sql, database, srv || DEFAULT_SERVER);
    if (result.success) {
      return { content: [{ type: 'text', text: result.data || '[]' }] };
    }
    return { content: [{ type: 'text', text: `ERRO: ${result.error}` }], isError: true };
  }
);

// Tool: list_columns
server.registerTool(
  'list_columns',
  {
    description: 'Lista as colunas de uma tabela ou view específica com tipos de dados.',
    inputSchema: {
      database:   z.string().describe('Banco de dados'),
      table_name: z.string().describe('Nome da tabela ou view'),
      schema:     z.string().optional().describe('Schema SQL (padrão: dbo)'),
      server:     z.string().optional().describe('Servidor SQL (padrão: SQL14\\dmcvp)'),
    },
  },
  async ({ database, table_name, schema, server: srv }) => {
    const s = schema || 'dbo';
    const sql = `SELECT COLUMN_NAME, DATA_TYPE, IS_NULLABLE, CHARACTER_MAXIMUM_LENGTH, NUMERIC_PRECISION FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = '${s}' AND TABLE_NAME = '${table_name}' ORDER BY ORDINAL_POSITION`;
    const result = runSql(sql, database, srv || DEFAULT_SERVER);
    if (result.success) {
      return { content: [{ type: 'text', text: result.data || '[]' }] };
    }
    return { content: [{ type: 'text', text: `ERRO: ${result.error}` }], isError: true };
  }
);

// Tool: list_databases
server.registerTool(
  'list_databases',
  {
    description: 'Lista todos os bancos de dados disponíveis no servidor SQL.',
    inputSchema: {
      server: z.string().optional().describe('Servidor SQL (padrão: SQL14\\dmcvp)'),
    },
  },
  async ({ server: srv }) => {
    const sql = `SELECT name, state_desc FROM sys.databases WHERE state = 0 ORDER BY name`;
    const result = runSql(sql, 'master', srv || DEFAULT_SERVER);
    if (result.success) {
      return { content: [{ type: 'text', text: result.data || '[]' }] };
    }
    return { content: [{ type: 'text', text: `ERRO: ${result.error}` }], isError: true };
  }
);

// Tool: search_tables
server.registerTool(
  'search_tables',
  {
    description: 'Busca tabelas e views por palavra-chave no nome. Use para descobrir onde ficam os dados de um domínio de negócio (ex: VENDA, APOLICE, SEGURO, PREV, PREST).',
    inputSchema: {
      keyword:  z.string().describe('Palavra-chave para buscar no nome (ex: VENDA, APOLICE, SEGURO, PREV)'),
      database: z.string().describe('Banco de dados onde buscar (ex: DMDB49, DMDB41, SENTINELA)'),
      server:   z.string().optional().describe('Servidor SQL (padrão: SQL14\\dmcvp)'),
    },
  },
  async ({ keyword, database, server: srv }) => {
    const kw = keyword.toUpperCase().replace(/'/g, "''");
    const sql = `SELECT TABLE_SCHEMA, TABLE_NAME, TABLE_TYPE FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME LIKE '%${kw}%' ORDER BY TABLE_TYPE, TABLE_NAME`;
    const result = runSql(sql, database, srv || DEFAULT_SERVER);
    if (result.success) {
      return { content: [{ type: 'text', text: result.data || '[]' }] };
    }
    return { content: [{ type: 'text', text: `ERRO: ${result.error}` }], isError: true };
  }
);

// ─── Start ───────────────────────────────────────────────────────────────────
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  process.stderr.write('MCP Sentinela SQL Server iniciado\n');
}

main().catch(err => {
  process.stderr.write(`Erro fatal: ${err.message}\n`);
  process.exit(1);
});
