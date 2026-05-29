#!/usr/bin/env node
/**
 * MCP Server — Permanência & Cancelamento Comercial CVP
 * Base: TB_VIDA_COBRANCA_CONSOLIDADA (SQL14\DMCVP / DMDB47)
 * Somente leitura.
 */

const path = require('path');
const fs   = require('fs');

// Resolve node_modules correto independente de onde o arquivo está (source ou mcp-cache)
function findTheiaModules() {
  const target = path.join('@modelcontextprotocol', 'sdk');
  let dir = __dirname;
  for (let i = 0; i < 10; i++) {
    const candidate = path.join(dir, 'node_modules');
    if (fs.existsSync(path.join(candidate, target))) return candidate;
    dir = path.dirname(dir);
  }
  // fallback explícito para path original (source)
  return path.resolve(__dirname, '../../theia-app/node_modules');
}
const THEIA_MODULES = findTheiaModules();

const { McpServer }            = require(path.join(THEIA_MODULES, '@modelcontextprotocol/sdk/dist/cjs/server/mcp.js'));
const { StdioServerTransport } = require(path.join(THEIA_MODULES, '@modelcontextprotocol/sdk/dist/cjs/server/stdio.js'));
const { z }                    = require(path.join(THEIA_MODULES, 'zod'));
const { execSync }             = require('child_process');

const HOST  = 'SQL14\\DMCVP';
const DB    = 'DMDB47';
const TABLE = 'TB_VIDA_COBRANCA_CONSOLIDADA';

// ─── SQL Execution ────────────────────────────────────────────────────────────
function runSql(sql) {
  const ts = new Date().toISOString();
  const preview = sql.replace(/\s+/g, ' ').trim().slice(0, 120);
  process.stderr.write(`[${ts}] [permanencia] QUERY → ${HOST}/${DB}: ${preview}${sql.length > 120 ? '…' : ''}\n`);

  const connStr  = `Server=${HOST};Database=${DB};Integrated Security=True;TrustServerCertificate=True;Connection Timeout=15`;
  const escapedSql = sql.replace(/\\/g, '\\\\').replace(/'/g, "''").replace(/\r?\n/g, ' ');
  const ps = [
    `$ErrorActionPreference = 'Stop'`,
    `$conn = New-Object System.Data.SqlClient.SqlConnection('${connStr}')`,
    `$conn.Open()`,
    `$cmd = $conn.CreateCommand()`,
    `$cmd.CommandTimeout = 55`,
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
      { encoding: 'utf8', timeout: 58000, maxBuffer: 20 * 1024 * 1024 }
    );
    const rows = (() => { try { const p = JSON.parse(result.trim()); return Array.isArray(p) ? p.length : 1; } catch { return '?'; } })();
    process.stderr.write(`[${ts}] [permanencia] OK — ${rows} linha(s)\n`);
    return { success: true, data: result.trim() };
  } catch (err) {
    const msg = (err.stderr || err.message || String(err)).trim();
    process.stderr.write(`[${ts}] [permanencia] ERRO — ${msg.slice(0, 200)}\n`);
    return { success: false, error: msg };
  }
}

// ─── Data Functions (reutilizadas pelos tools e pelo salvar_dashboard) ────────

function fetchKpis() {
  const sql = `
    SELECT
      COUNT(*)                                                                                              AS TOTAL_CONTRATOS,
      SUM(CASE WHEN DATEDIFF(MONTH, DTA_VENDA, ISNULL(DTA_CANCELAMENTO, GETDATE())) >= 1  THEN 1 ELSE 0 END) AS RET_M1,
      SUM(CASE WHEN DATEDIFF(MONTH, DTA_VENDA, GETDATE()) >= 1                            THEN 1 ELSE 0 END) AS ELIG_M1,
      SUM(CASE WHEN DATEDIFF(MONTH, DTA_VENDA, ISNULL(DTA_CANCELAMENTO, GETDATE())) >= 6  THEN 1 ELSE 0 END) AS RET_M6,
      SUM(CASE WHEN DATEDIFF(MONTH, DTA_VENDA, GETDATE()) >= 6                            THEN 1 ELSE 0 END) AS ELIG_M6,
      SUM(CASE WHEN DATEDIFF(MONTH, DTA_VENDA, ISNULL(DTA_CANCELAMENTO, GETDATE())) >= 12 THEN 1 ELSE 0 END) AS RET_M12,
      SUM(CASE WHEN DATEDIFF(MONTH, DTA_VENDA, GETDATE()) >= 12                           THEN 1 ELSE 0 END) AS ELIG_M12
    FROM ${TABLE}
    WHERE DTA_VENDA IS NOT NULL
      AND DTA_VENDA <= GETDATE()
  `;
  const r = runSql(sql);
  if (!r.success) throw new Error('kpis: ' + r.error);

  let row = {};
  try {
    const parsed = JSON.parse(r.data);
    row = (Array.isArray(parsed) ? parsed[0] : parsed) || {};
  } catch(e) {}

  const pct = (num, den) => den > 0 ? Math.round(num / den * 10000) / 100 : null;
  const kpis = {
    TOTAL_CONTRATOS:         row.TOTAL_CONTRATOS,
    RET_M1:                  row.RET_M1,
    ELIG_M1:                 row.ELIG_M1,
    RET_M6:                  row.RET_M6,
    ELIG_M6:                 row.ELIG_M6,
    RET_M12:                 row.RET_M12,
    ELIG_M12:                row.ELIG_M12,
    RETENCAO_M1_PCT:         pct(row.RET_M1,  row.ELIG_M1),
    RETENCAO_M6_PCT:         pct(row.RET_M6,  row.ELIG_M6),
    RETENCAO_M12_PCT:        pct(row.RET_M12, row.ELIG_M12),
    CHURN_ACUMULADO_M12_PCT: row.ELIG_M12 > 0
      ? Math.round((1 - row.RET_M12 / row.ELIG_M12) * 10000) / 100 : null,
  };

  const sqlPiores = `
    SELECT TOP 10
      YEAR(DTA_VENDA)                                                                                           AS ANO_VENDA,
      MONTH(DTA_VENDA)                                                                                          AS MES_VENDA,
      RIGHT('0' + CAST(MONTH(DTA_VENDA) AS VARCHAR), 2)                                                        AS MES_VENDA_STR,
      COUNT(*)                                                                                                  AS CONTRATOS,
      SUM(CASE WHEN DATEDIFF(MONTH, DTA_VENDA, ISNULL(DTA_CANCELAMENTO, GETDATE())) >= 6 THEN 1 ELSE 0 END)   AS RETIDOS_M6,
      COUNT(*)                                                                                                  AS ELIG_M6
    FROM ${TABLE}
    WHERE DTA_VENDA IS NOT NULL
      AND DTA_VENDA <= DATEADD(MONTH, -6, CAST(GETDATE() AS DATE))
    GROUP BY YEAR(DTA_VENDA), MONTH(DTA_VENDA)
    ORDER BY ROUND(100.0 - SUM(CASE WHEN DATEDIFF(MONTH, DTA_VENDA, ISNULL(DTA_CANCELAMENTO, GETDATE())) >= 6 THEN 1 ELSE 0 END) * 100.0 / NULLIF(COUNT(*),0), 2) DESC
  `;
  const rp = runSql(sqlPiores);
  if (!rp.success) throw new Error('pioresSafras: ' + rp.error);

  let pioresSafras = [];
  try {
    pioresSafras = JSON.parse(rp.data).map(x => ({
      COHORT:      `${x.ANO_VENDA}-${x.MES_VENDA_STR}`,
      CONTRATOS:   x.CONTRATOS,
      ELIG_M6:     x.ELIG_M6,
      RETIDOS_M6:  x.RETIDOS_M6,
      CHURN_M6_PCT: x.ELIG_M6 > 0
        ? Math.round((1 - x.RETIDOS_M6 / x.ELIG_M6) * 10000) / 100 : null,
    }));
  } catch(e) {}

  return { kpis, pioresSafras };
}

function fetchPiramide(meses) {
  const maxMeses = Math.min(meses ?? 24, 48);
  const sql = `
    WITH BASE AS (
      SELECT
        DATEDIFF(MONTH, DTA_VENDA, GETDATE())                                               AS MES_DESDE_VENDA,
        DATEDIFF(MONTH, DTA_VENDA, ISNULL(DTA_CANCELAMENTO, GETDATE()))                     AS MESES_CANCEL
      FROM ${TABLE}
      WHERE DTA_VENDA IS NOT NULL
        AND DTA_VENDA >= DATEADD(MONTH, -${maxMeses}, DATEADD(DAY, 1-DAY(GETDATE()), CAST(GETDATE() AS DATE)))
        AND DTA_VENDA <= GETDATE()
    )
    SELECT
      MES_DESDE_VENDA,
      'Mes ' + CAST(MES_DESDE_VENDA AS VARCHAR)                                             AS LABEL_MES,
      COUNT(*)                                                                               AS CONTRATOS_ELEGIVEIS,
      SUM(CASE WHEN MESES_CANCEL >= MES_DESDE_VENDA THEN 1 ELSE 0 END)                     AS CONTRATOS_RETIDOS,
      ROUND(SUM(CASE WHEN MESES_CANCEL >= MES_DESDE_VENDA THEN 1.0 ELSE 0 END)
        / NULLIF(COUNT(*), 0) * 100, 2)                                                     AS PCT_RETENCAO,
      ROUND(100 - SUM(CASE WHEN MESES_CANCEL >= MES_DESDE_VENDA THEN 1.0 ELSE 0 END)
        / NULLIF(COUNT(*), 0) * 100, 2)                                                     AS PCT_CHURN_ACUMULADO
    FROM BASE
    GROUP BY MES_DESDE_VENDA
    ORDER BY MES_DESDE_VENDA
  `;
  const r = runSql(sql);
  if (!r.success) throw new Error('piramide: ' + r.error);
  try { return JSON.parse(r.data); } catch(e) { return []; }
}

function fetchCoortes(meses, safra_inicio, safra_fim) {
  const maxMeses = Math.min(meses ?? 24, 24);

  const dtInicioVenda = safra_inicio
    ? `CAST('${safra_inicio}-01' AS DATE)`
    : `DATEADD(MONTH, -24, DATEADD(DAY, 1 - DAY(GETDATE()), CAST(GETDATE() AS DATE)))`;
  const dtFimVenda = safra_fim
    ? `EOMONTH('${safra_fim}-01')`
    : `EOMONTH(DATEADD(MONTH, -1, GETDATE()))`;

  const sql = `
    WITH
    Meses AS (
      SELECT 1 AS N UNION ALL SELECT 2  UNION ALL SELECT 3  UNION ALL SELECT 4  UNION ALL
      SELECT 5     UNION ALL SELECT 6  UNION ALL SELECT 7  UNION ALL SELECT 8  UNION ALL
      SELECT 9     UNION ALL SELECT 10 UNION ALL SELECT 11 UNION ALL SELECT 12 UNION ALL
      SELECT 13    UNION ALL SELECT 14 UNION ALL SELECT 15 UNION ALL SELECT 16 UNION ALL
      SELECT 17    UNION ALL SELECT 18 UNION ALL SELECT 19 UNION ALL SELECT 20 UNION ALL
      SELECT 21    UNION ALL SELECT 22 UNION ALL SELECT 23 UNION ALL SELECT 24
    ),
    Contratos AS (
      SELECT
        YEAR(DTA_VENDA)  AS ANO_VENDA,
        MONTH(DTA_VENDA) AS MES_VENDA,
        DTA_VENDA,
        DTA_CANCELAMENTO,
        DATEDIFF(MONTH, DTA_VENDA,
          DATEADD(DAY, 1 - DAY(GETDATE()), CAST(GETDATE() AS DATE))) AS MES_VIDA_ATUAL
      FROM ${TABLE}
      WHERE DTA_VENDA IS NOT NULL
        AND DTA_VENDA >= ${dtInicioVenda}
        AND DTA_VENDA <= ${dtFimVenda}
    )
    SELECT
      CAST(c.ANO_VENDA AS VARCHAR) + '-'
        + RIGHT('0' + CAST(c.MES_VENDA AS VARCHAR), 2)   AS COHORT_MES_ANO,
      c.ANO_VENDA,
      c.MES_VENDA,
      m.N                                                 AS MES_DESDE_VENDA,
      COUNT(*)                                            AS TAMANHO_COHORT,
      SUM(CASE
            WHEN c.DTA_CANCELAMENTO IS NULL
              OR DATEDIFF(MONTH, c.DTA_VENDA, c.DTA_CANCELAMENTO) >= m.N
            THEN 1 ELSE 0
          END)                                            AS CONTRATOS_RETIDOS,
      ROUND(
        SUM(CASE
              WHEN c.DTA_CANCELAMENTO IS NULL
                OR DATEDIFF(MONTH, c.DTA_VENDA, c.DTA_CANCELAMENTO) >= m.N
              THEN 1.0 ELSE 0
            END) / NULLIF(COUNT(*), 0) * 100, 2)         AS PCT_RETENCAO
    FROM Contratos c
    CROSS JOIN Meses m
    WHERE m.N <= c.MES_VIDA_ATUAL
      AND m.N <= ${maxMeses}
    GROUP BY c.ANO_VENDA, c.MES_VENDA, m.N
    ORDER BY c.ANO_VENDA, c.MES_VENDA, m.N
  `;
  const r = runSql(sql);
  if (!r.success) throw new Error('coortes: ' + r.error);
  try { return JSON.parse(r.data); } catch(e) { return []; }
}

function fetchCancelamentos(janela_dias, data_inicio, data_fim) {
  const dias = janela_dias ?? 90;
  const whereInicio = data_inicio
    ? `AND DTA_CANCELAMENTO >= '${data_inicio}'`
    : `AND DTA_CANCELAMENTO >= DATEADD(DAY, -${dias}, CAST(GETDATE() AS DATE))`;
  const whereFim = data_fim
    ? `AND DTA_CANCELAMENTO < DATEADD(DAY, 1, CAST('${data_fim}' AS DATE))`
    : `AND DTA_CANCELAMENTO < CAST(GETDATE() AS DATE)`;

  const sql = `
    SELECT
      CAST(DTA_CANCELAMENTO AS DATE)              AS DTA_CANCELAMENTO_COMERCIAL,
      COUNT(*)                                    AS QTD_CANCELAMENTOS,
      ROUND(SUM(ISNULL(VLR_ULT_PREMIO_PARCELA, 0)), 2) AS VOLUME_CANCELADO_RS,
      ROUND(AVG(ISNULL(VLR_ULT_PREMIO_PARCELA, 0)), 2) AS TICKET_MEDIO_RS
    FROM ${TABLE}
    WHERE DTA_CANCELAMENTO IS NOT NULL
      AND QTD_PARCELA_EM_ABERTO >= 3
      ${whereInicio}
      ${whereFim}
    GROUP BY CAST(DTA_CANCELAMENTO AS DATE)
    ORDER BY DTA_CANCELAMENTO_COMERCIAL
  `;
  const r = runSql(sql);
  if (!r.success) throw new Error('cancelamentos: ' + r.error);
  try { return JSON.parse(r.data); } catch(e) { return []; }
}

function fetchImpacto(ano) {
  const anoCalc  = ano ?? new Date().getFullYear();
  const dtInicio = `'${anoCalc}-01-01'`;
  const dtFim    = `DATEADD(DAY, -DAY(GETDATE()), CAST(GETDATE() AS DATE))`;

  const sql = `
    SELECT
      MONTH(DTA_CANCELAMENTO)                                              AS MES_NUM,
      RIGHT('0' + CAST(MONTH(DTA_CANCELAMENTO) AS VARCHAR), 2)            AS MES_STR,
      COUNT(*)                                                             AS QTD_CANCELAMENTOS,
      ROUND(SUM(ISNULL(VLR_ULT_PREMIO_PARCELA, 0)), 2)                   AS VOLUME_MENSAL_CANCELADO_RS
    FROM ${TABLE}
    WHERE DTA_CANCELAMENTO IS NOT NULL
      AND QTD_PARCELA_EM_ABERTO >= 3
      AND DTA_CANCELAMENTO >= ${dtInicio}
      AND DTA_CANCELAMENTO <= ${dtFim}
    GROUP BY MONTH(DTA_CANCELAMENTO)
    ORDER BY MES_NUM
  `;
  const r = runSql(sql);
  if (!r.success) throw new Error('impacto: ' + r.error);

  let rows = [];
  try { rows = JSON.parse(r.data); } catch(e) {}

  const detalhe = rows.map(x => ({
    ANO:                       anoCalc,
    MES_NUM:                   x.MES_NUM,
    MES:                       `${anoCalc}-${x.MES_STR}`,
    QTD_CANCELAMENTOS:         x.QTD_CANCELAMENTOS,
    VOLUME_MENSAL_CANCELADO_RS: x.VOLUME_MENSAL_CANCELADO_RS,
    MULTIPLICADOR_IMPACTO_ANO: 13 - x.MES_NUM,
    IMPACTO_ANO_RS:            Math.round(x.VOLUME_MENSAL_CANCELADO_RS * (13 - x.MES_NUM) * 100) / 100,
  }));

  return {
    ANO:                     anoCalc,
    QTD_CANCELAMENTOS_TOTAL: detalhe.reduce((s, x) => s + x.QTD_CANCELAMENTOS, 0),
    VOLUME_CANCELADO_RS:     Math.round(detalhe.reduce((s, x) => s + x.VOLUME_MENSAL_CANCELADO_RS, 0) * 100) / 100,
    IMPACTO_ANO_RS:          Math.round(detalhe.reduce((s, x) => s + x.IMPACTO_ANO_RS, 0) * 100) / 100,
    detalhe_por_mes:         detalhe,
  };
}

// ─── MCP Server ───────────────────────────────────────────────────────────────
const server = new McpServer({ name: 'cvp-permanencia', version: '2.2.0' });

// ── Tool 1: kpis_permanencia ──────────────────────────────────────────────────
server.registerTool('kpis_permanencia', {
  description: `Retorna KPIs consolidados de permanência: total contratos, retenção M1/M6/M12, churn acumulado M12 e top 10 piores safras por churn M6.
Use como ponto de partida — traz todos os números do topo do dashboard em uma única chamada rápida.`,
  inputSchema: {},
}, async () => {
  try {
    const { kpis, pioresSafras } = fetchKpis();
    return { content: [{ type: 'text', text: JSON.stringify({ ...kpis, piores_safras_churn_m6: pioresSafras }, null, 2) }] };
  } catch(e) {
    return { content: [{ type: 'text', text: 'Erro kpis: ' + e.message }], isError: true };
  }
});

// ── Tool 2: piramide_permanencia ──────────────────────────────────────────────
server.registerTool('piramide_permanencia', {
  description: `Calcula a pirâmide de permanência comercial agregada.
Retorna por MES_DESDE_VENDA: contratos elegíveis, retidos e % retenção.
Use para gerar a pirâmide de barras e os KPIs de retenção.`,
  inputSchema: {
    meses: z.number().optional().describe('Quantos meses exibir (padrão: 24, máximo: 48)'),
  },
}, async ({ meses }) => {
  try {
    const data = fetchPiramide(meses);
    return { content: [{ type: 'text', text: JSON.stringify(data) }] };
  } catch(e) {
    return { content: [{ type: 'text', text: 'Erro pirâmide: ' + e.message }], isError: true };
  }
});

// ── Tool 3: cohort_permanencia ────────────────────────────────────────────────
server.registerTool('cohort_permanencia', {
  description: `Calcula matriz de coortes (safras × meses de vida) de retenção comercial.
Retorna UMA LINHA POR (safra × mês de vida já decorrido) — base para o heatmap completo.
Cada safra aparece em todos os meses de vida já realizados (M1 até sua idade atual),
permitindo visualizar a curva histórica completa de retenção por coorte.
Use para gerar o heatmap de retenção e identificar em qual mês cada safra degradou.`,
  inputSchema: {
    meses:        z.number().optional().describe('Meses de vida máximo a exibir (padrão: 24, máximo: 24)'),
    safra_inicio: z.string().optional().describe('Safra inicial YYYY-MM (padrão: 24 meses atrás)'),
    safra_fim:    z.string().optional().describe('Safra final YYYY-MM (padrão: mês passado)'),
  },
}, async ({ meses, safra_inicio, safra_fim }) => {
  try {
    const data = fetchCoortes(meses, safra_inicio, safra_fim);
    return { content: [{ type: 'text', text: JSON.stringify(data) }] };
  } catch(e) {
    return { content: [{ type: 'text', text: 'Erro cohort: ' + e.message }], isError: true };
  }
});

// ── Tool 4: cancelamentos_diarios ─────────────────────────────────────────────
server.registerTool('cancelamentos_diarios', {
  description: `Retorna cancelamentos comerciais agrupados por dia (QTD_PARCELA_EM_ABERTO >= 3).
Inclui: data, quantidade de cancelamentos e volume R$ (VLR_ULT_PREMIO_PARCELA).
Use para gerar o gráfico "Cancelamentos Comerciais por Dia" e a tabela dos últimos dias.`,
  inputSchema: {
    janela_dias: z.number().optional().describe('Dias retroativos (padrão: 90)'),
    data_inicio: z.string().optional().describe('Data início YYYY-MM-DD (sobrepõe janela_dias)'),
    data_fim:    z.string().optional().describe('Data fim YYYY-MM-DD (padrão: ontem)'),
  },
}, async ({ janela_dias, data_inicio, data_fim }) => {
  try {
    const data = fetchCancelamentos(janela_dias, data_inicio, data_fim);
    return { content: [{ type: 'text', text: JSON.stringify(data) }] };
  } catch(e) {
    return { content: [{ type: 'text', text: 'Erro cancelamentos: ' + e.message }], isError: true };
  }
});

// ── Tool 5: impacto_faturamento_ano ───────────────────────────────────────────
server.registerTool('impacto_faturamento_ano', {
  description: `Calcula o impacto dos cancelamentos comerciais no faturamento do ano corrente.
Lógica: volume cancelado no mês × meses restantes no ano (jan×12, fev×11, mar×10...).
Retorna KPIs totais e detalhe por mês. Use para o bloco "Impacto no Faturamento do Ano".`,
  inputSchema: {
    ano: z.number().optional().describe('Ano a calcular (padrão: ano atual)'),
  },
}, async ({ ano }) => {
  try {
    const data = fetchImpacto(ano);
    return { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] };
  } catch(e) {
    return { content: [{ type: 'text', text: 'Erro impacto: ' + e.message }], isError: true };
  }
});

// ── Tool 6: salvar_dashboard ──────────────────────────────────────────────────
server.registerTool('salvar_dashboard', {
  description: `Coleta todos os dados de permanência (KPIs, pirâmide, coortes, cancelamentos, impacto),
monta o JSON do dashboard internamente e salva no portal CVP AgentHub via API REST.
Chame este tool SOMENTE quando o usuário confirmar que quer salvar.
Não é necessário passar dados — o MCP executa todas as consultas automaticamente.`,
  inputSchema: {
    titDash:              z.string().describe('Título do dashboard. Ex: "Dashboard de Permanência — Mai/2026"'),
    txtPeriodoRefDash:    z.string().describe('Período de referência. Ex: "Mai/2026"'),
    meses_cohort:         z.number().optional().describe('Profundidade do heatmap de coortes em meses (padrão: 24)'),
    meses_piramide:       z.number().optional().describe('Profundidade da pirâmide em meses (padrão: 24)'),
    janela_cancelamentos: z.number().optional().describe('Janela de cancelamentos diários em dias (padrão: 90)'),
    ano_impacto:          z.number().optional().describe('Ano do impacto no faturamento (padrão: ano atual)'),
  },
}, async ({ titDash, txtPeriodoRefDash, meses_cohort, meses_piramide, janela_cancelamentos, ano_impacto }) => {
  const http = require('http');

  // Executa todas as consultas em sequência, coletando erros parciais
  const erros = [];

  let kpis = null, pioresSafras = null;
  try {
    const r = fetchKpis();
    kpis         = r.kpis;
    pioresSafras = r.pioresSafras;
  } catch(e) { erros.push(e.message); }

  let piramide = null;
  try { piramide = fetchPiramide(meses_piramide); }
  catch(e) { erros.push(e.message); }

  let coortes = null;
  try { coortes = fetchCoortes(meses_cohort); }
  catch(e) { erros.push(e.message); }

  let cancelamentosDiarios = null;
  try { cancelamentosDiarios = fetchCancelamentos(janela_cancelamentos); }
  catch(e) { erros.push(e.message); }

  let impactoMensal = null;
  try { impactoMensal = fetchImpacto(ano_impacto); }
  catch(e) { erros.push(e.message); }

  if (erros.length > 0) {
    return {
      content: [{ type: 'text', text: JSON.stringify({
        sucesso: false,
        mensagem: 'Falha ao coletar dados antes de salvar.',
        erros,
      }) }],
      isError: true,
    };
  }

  // Monta o payload completo
  const dadosJson = JSON.stringify({
    kpis,
    pioresSafras,
    piramide,
    coortes,
    cancelamentosDiarios,
    impactoMensal,
  });

  const payload = JSON.stringify({
    titDash,
    tipDash:          'permanencia',
    nomAgenteDash:    'PermanenciaAgent',
    txtPeriodoRefDash,
    txtDadosJsonDash: dadosJson,
  });

  const result = await new Promise((resolve) => {
    const options = {
      hostname: 'servicosstdev.caixavidaeprevidencia.intranet',
      port:     80,
      path:     '/api/dashboards',
      method:   'POST',
      headers:  { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) },
      timeout:  15000,
    };
    const req = http.request(options, res => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    });
    req.on('error',   err => resolve({ status: 0, body: err.message }));
    req.on('timeout', ()  => { req.destroy(); resolve({ status: 0, body: 'Timeout ao conectar à API' }); });
    req.write(payload);
    req.end();
  });

  if (result.status === 200 || result.status === 201) {
    let id = '?';
    try {
      const parsed = JSON.parse(result.body);
      id = parsed?.entidade?.idDash ?? parsed?.Entidade?.IdDash ?? '?';
    } catch (_) {}
    return { content: [{ type: 'text', text: JSON.stringify({
      sucesso:   true,
      idDash:    id,
      mensagem:  `Dashboard salvo com sucesso! ID #${id}. Acesse em: /cvp-agente/dashboards/${id}`,
    }) }] };
  }

  return { content: [{ type: 'text', text: JSON.stringify({
    sucesso:  false,
    status:   result.status,
    mensagem: result.body,
  }) }], isError: true };
});

// ─── Start ────────────────────────────────────────────────────────────────────
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('MCP Permanencia CVP iniciado v2.0.0');
}
main().catch(console.error);
