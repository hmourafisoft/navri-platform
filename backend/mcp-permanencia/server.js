#!/usr/bin/env node
/**
 * MCP Server — Permanência & Cancelamento Comercial CVP
 * Base: TB_VIDA_COBRANCA_CONSOLIDADA (SQL14\DMCVP / DMDB47)
 * Somente leitura.
 */

const path = require('path');
const THEIA_MODULES = path.resolve(__dirname, '../../theia-app/node_modules');

const { McpServer }            = require(path.join(THEIA_MODULES, '@modelcontextprotocol/sdk/dist/cjs/server/mcp.js'));
const { StdioServerTransport } = require(path.join(THEIA_MODULES, '@modelcontextprotocol/sdk/dist/cjs/server/stdio.js'));
const { z }                    = require(path.join(THEIA_MODULES, 'zod'));
const { execSync }             = require('child_process');

const HOST  = 'SQL14\\DMCVP';
const DB    = 'DMDB47';
const TABLE = 'TB_VIDA_COBRANCA_CONSOLIDADA';

// ─── SQL Execution ────────────────────────────────────────────────────────────
function runSql(sql) {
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
    return { success: true, data: result.trim() };
  } catch (err) {
    return { success: false, error: (err.stderr || err.message || String(err)).trim() };
  }
}

// ─── MCP Server ───────────────────────────────────────────────────────────────
const server = new McpServer({ name: 'cvp-permanencia', version: '1.1.0' });

// ── Tool 1: kpis_permanencia ──────────────────────────────────────────────────
server.registerTool('kpis_permanencia', {
  description: `Retorna KPIs consolidados de permanência: total contratos, retenção M1/M6/M12, churn acumulado M12 e top 10 piores safras por churn M6.
Use como ponto de partida — traz todos os números do topo do dashboard em uma única chamada rápida.`,
  inputSchema: {},
}, async () => {
  // Query única sem DISTINCT — usa COUNT com agregação direta, filtros sargáveis
  const sql = `
    SELECT
      COUNT(*)                                                                        AS TOTAL_CONTRATOS,
      SUM(CASE WHEN DATEDIFF(MONTH, DTA_VENDA, GETDATE()) >= 1
               AND ISNULL(QTD_PARCELA_EM_ABERTO,0) < 3
               AND DATEDIFF(MONTH, DTA_VENDA, GETDATE()) >= 1 THEN 1 ELSE 0 END)    AS RET_M1,
      SUM(CASE WHEN DATEDIFF(MONTH, DTA_VENDA, GETDATE()) >= 1 THEN 1 ELSE 0 END)   AS ELIG_M1,
      SUM(CASE WHEN DATEDIFF(MONTH, DTA_VENDA, GETDATE()) >= 6
               AND ISNULL(QTD_PARCELA_EM_ABERTO,0) < 3 THEN 1 ELSE 0 END)          AS RET_M6,
      SUM(CASE WHEN DATEDIFF(MONTH, DTA_VENDA, GETDATE()) >= 6 THEN 1 ELSE 0 END)   AS ELIG_M6,
      SUM(CASE WHEN DATEDIFF(MONTH, DTA_VENDA, GETDATE()) >= 12
               AND ISNULL(QTD_PARCELA_EM_ABERTO,0) < 3 THEN 1 ELSE 0 END)          AS RET_M12,
      SUM(CASE WHEN DATEDIFF(MONTH, DTA_VENDA, GETDATE()) >= 12 THEN 1 ELSE 0 END)  AS ELIG_M12
    FROM ${TABLE}
    WHERE DTA_VENDA IS NOT NULL
      AND DTA_VENDA <= GETDATE()
  `;
  const r = runSql(sql);
  if (!r.success) return { content: [{ type: 'text', text: 'Erro kpis: ' + r.error }], isError: true };

  let row = {};
  try { row = JSON.parse(r.data)[0] || {}; } catch(e) {}

  const pct = (num, den) => den > 0 ? Math.round(num / den * 10000) / 100 : null;
  const kpis = {
    TOTAL_CONTRATOS:        row.TOTAL_CONTRATOS,
    RETENCAO_M1_PCT:        pct(row.RET_M1,  row.ELIG_M1),
    RETENCAO_M6_PCT:        pct(row.RET_M6,  row.ELIG_M6),
    RETENCAO_M12_PCT:       pct(row.RET_M12, row.ELIG_M12),
    CHURN_ACUMULADO_M12_PCT: row.ELIG_M12 > 0
      ? Math.round((1 - row.RET_M12 / row.ELIG_M12) * 10000) / 100 : null,
  };

  // Piores safras — query separada, leve: apenas GROUP BY ano/mês de venda
  const sqlPiores = `
    SELECT TOP 10
      YEAR(DTA_VENDA)                                                              AS ANO_VENDA,
      MONTH(DTA_VENDA)                                                             AS MES_VENDA,
      RIGHT('0' + CAST(MONTH(DTA_VENDA) AS VARCHAR), 2)                           AS MES_VENDA_STR,
      COUNT(*)                                                                     AS CONTRATOS,
      SUM(CASE WHEN DATEDIFF(MONTH, DTA_VENDA, GETDATE()) >= 6
               AND ISNULL(QTD_PARCELA_EM_ABERTO,0) < 3 THEN 1 ELSE 0 END)        AS RETIDOS_M6,
      COUNT(*)                                                                     AS ELIG_M6
    FROM ${TABLE}
    WHERE DTA_VENDA IS NOT NULL
      AND DTA_VENDA <= DATEADD(MONTH, -6, CAST(GETDATE() AS DATE))
    GROUP BY YEAR(DTA_VENDA), MONTH(DTA_VENDA)
    ORDER BY ROUND(100.0 - SUM(CASE WHEN DATEDIFF(MONTH, DTA_VENDA, GETDATE()) >= 6
               AND ISNULL(QTD_PARCELA_EM_ABERTO,0) < 3 THEN 1 ELSE 0 END) * 100.0 / NULLIF(COUNT(*),0), 2) DESC
  `;
  const rp = runSql(sqlPiores);
  let piores = [];
  try {
    const rows = JSON.parse(rp.data);
    piores = rows.map(x => ({
      COHORT: `${x.ANO_VENDA}-${x.MES_VENDA_STR}`,
      CONTRATOS: x.CONTRATOS,
      RETIDOS_M6: x.RETIDOS_M6,
      CHURN_M6_PCT: x.ELIG_M6 > 0
        ? Math.round((1 - x.RETIDOS_M6 / x.ELIG_M6) * 10000) / 100 : null,
    }));
  } catch(e) {}

  return { content: [{ type: 'text', text: JSON.stringify({ ...kpis, piores_safras_churn_m6: piores }, null, 2) }] };
});

// ── Tool 2: piramide_permanencia ──────────────────────────────────────────────
server.registerTool('piramide_permanencia', {
  description: `Calcula a pirâmide de permanência comercial agregada.
Retorna por MES_DESDE_VENDA: contratos elegíveis, retidos e % retenção.
Visão comercial: M1 = pagou 2ª parcela (QTD_PARCELA_EM_ABERTO < 3).
Use para gerar a pirâmide de barras e os KPIs de retenção.`,
  inputSchema: {
    meses: z.number().optional().describe('Quantos meses exibir (padrão: 24, máximo: 48)'),
  },
}, async ({ meses }) => {
  const maxMeses = Math.min(meses ?? 24, 48);

  // Usa CASE/SUM em único scan — sem CTEs aninhadas, sem DISTINCT
  const sql = `
    SELECT
      DATEDIFF(MONTH, DTA_VENDA, GETDATE())                                   AS MES_DESDE_VENDA,
      'Mes ' + CAST(DATEDIFF(MONTH, DTA_VENDA, GETDATE()) AS VARCHAR)         AS LABEL_MES,
      COUNT(*)                                                                 AS CONTRATOS_ELEGIVEIS,
      SUM(CASE WHEN DATEDIFF(MONTH, DTA_VENDA, GETDATE()) = 0
               OR ISNULL(QTD_PARCELA_EM_ABERTO,0) < 3 THEN 1 ELSE 0 END)    AS CONTRATOS_RETIDOS,
      ROUND(
        SUM(CASE WHEN DATEDIFF(MONTH, DTA_VENDA, GETDATE()) = 0
                 OR ISNULL(QTD_PARCELA_EM_ABERTO,0) < 3 THEN 1.0 ELSE 0 END)
        / NULLIF(COUNT(*), 0) * 100, 2)                                       AS PCT_RETENCAO,
      ROUND(100 - SUM(CASE WHEN DATEDIFF(MONTH, DTA_VENDA, GETDATE()) = 0
                           OR ISNULL(QTD_PARCELA_EM_ABERTO,0) < 3 THEN 1.0 ELSE 0 END)
        / NULLIF(COUNT(*), 0) * 100, 2)                                       AS PCT_CHURN_ACUMULADO
    FROM ${TABLE}
    WHERE DTA_VENDA IS NOT NULL
      AND DTA_VENDA >= DATEADD(MONTH, -${maxMeses}, DATEADD(DAY, 1-DAY(GETDATE()), CAST(GETDATE() AS DATE)))
      AND DTA_VENDA <= GETDATE()
    GROUP BY DATEDIFF(MONTH, DTA_VENDA, GETDATE())
    ORDER BY MES_DESDE_VENDA
  `;
  const r = runSql(sql);
  if (!r.success) return { content: [{ type: 'text', text: 'Erro pirâmide: ' + r.error }], isError: true };
  return { content: [{ type: 'text', text: r.data }] };
});

// ── Tool 3: cohort_permanencia ────────────────────────────────────────────────
server.registerTool('cohort_permanencia', {
  description: `Calcula matriz de coortes (safras × meses de vida) de retenção comercial.
Cada linha = safra (mês/ano de venda). Cada coluna = mês desde a venda. Valor = % retidos.
Use para gerar o heatmap de retenção por coorte e identificar piores safras.`,
  inputSchema: {
    meses:        z.number().optional().describe('Meses de vida (padrão: 12, máximo: 24)'),
    safra_inicio: z.string().optional().describe('Safra inicial YYYY-MM (padrão: 24 meses atrás)'),
    safra_fim:    z.string().optional().describe('Safra final YYYY-MM (padrão: mês passado)'),
  },
}, async ({ meses, safra_inicio, safra_fim }) => {
  const maxMeses = Math.min(meses ?? 12, 24);

  // Calcular datas de corte a partir dos parâmetros
  const dtInicioVenda = safra_inicio
    ? `CAST('${safra_inicio}-01' AS DATE)`
    : `DATEADD(MONTH, -24, DATEADD(DAY, 1 - DAY(GETDATE()), CAST(GETDATE() AS DATE)))`;
  const dtFimVenda = safra_fim
    ? `EOMONTH('${safra_fim}-01')`
    : `EOMONTH(DATEADD(MONTH, -1, GETDATE()))`;

  // Scan único: agrupa por ano/mês da venda e mês desde a venda
  const sql = `
    SELECT
      YEAR(DTA_VENDA)                                                              AS ANO_VENDA,
      MONTH(DTA_VENDA)                                                             AS MES_VENDA,
      RIGHT('0' + CAST(MONTH(DTA_VENDA) AS VARCHAR), 2)                           AS MES_VENDA_STR,
      DATEDIFF(MONTH, DTA_VENDA, GETDATE())                                        AS MES_DESDE_VENDA,
      COUNT(*)                                                                     AS TAMANHO_COHORT,
      SUM(CASE WHEN DATEDIFF(MONTH, DTA_VENDA, GETDATE()) = 0
               OR ISNULL(QTD_PARCELA_EM_ABERTO,0) < 3 THEN 1 ELSE 0 END)         AS CONTRATOS_RETIDOS,
      ROUND(
        SUM(CASE WHEN DATEDIFF(MONTH, DTA_VENDA, GETDATE()) = 0
                 OR ISNULL(QTD_PARCELA_EM_ABERTO,0) < 3 THEN 1.0 ELSE 0 END)
        / NULLIF(COUNT(*), 0) * 100, 2)                                            AS PCT_RETENCAO
    FROM ${TABLE}
    WHERE DTA_VENDA IS NOT NULL
      AND DTA_VENDA >= ${dtInicioVenda}
      AND DTA_VENDA <= ${dtFimVenda}
    GROUP BY YEAR(DTA_VENDA), MONTH(DTA_VENDA), DATEDIFF(MONTH, DTA_VENDA, GETDATE())
    ORDER BY ANO_VENDA, MES_VENDA, MES_DESDE_VENDA
  `;
  const res = runSql(sql);
  if (!res.success) return { content: [{ type: 'text', text: 'Erro cohort: ' + res.error }], isError: true };

  // Formatar COHORT_MES_ANO no resultado
  let rows = [];
  try { rows = JSON.parse(res.data); } catch(e) {}
  const formatted = rows.map(r => ({
    COHORT_MES_ANO:    `${r.ANO_VENDA}-${r.MES_VENDA_STR}`,
    MES_DESDE_VENDA:   r.MES_DESDE_VENDA,
    TAMANHO_COHORT:    r.TAMANHO_COHORT,
    CONTRATOS_RETIDOS: r.CONTRATOS_RETIDOS,
    PCT_RETENCAO:      r.PCT_RETENCAO,
  }));
  return { content: [{ type: 'text', text: JSON.stringify(formatted) }] };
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
  const dias = janela_dias ?? 90;
  // Filtro sargável: comparar diretamente com coluna DATE sem CAST no lado da coluna
  const dtInicio = data_inicio ?? null;
  const dtFim    = data_fim    ?? null;

  const whereInicio = dtInicio
    ? `AND DTA_CANCELAMENTO >= '${dtInicio}'`
    : `AND DTA_CANCELAMENTO >= DATEADD(DAY, -${dias}, CAST(GETDATE() AS DATE))`;
  const whereFim = dtFim
    ? `AND DTA_CANCELAMENTO < DATEADD(DAY, 1, CAST('${dtFim}' AS DATE))`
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
  if (!r.success) return { content: [{ type: 'text', text: 'Erro cancelamentos: ' + r.error }], isError: true };
  return { content: [{ type: 'text', text: r.data }] };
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
  const anoCalc  = ano ?? new Date().getFullYear();
  const dtInicio = `'${anoCalc}-01-01'`;
  const dtFim    = `DATEADD(DAY, -DAY(GETDATE()), CAST(GETDATE() AS DATE))`; // início do mês atual - 1 dia = fim mês passado

  // Filtro sargável: DTA_CANCELAMENTO entre datas fixas sem funções na coluna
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
  if (!r.success) return { content: [{ type: 'text', text: 'Erro impacto: ' + r.error }], isError: true };

  let rows = [];
  try { rows = JSON.parse(r.data); } catch(e) {}

  const detalhe = rows.map(x => ({
    ANO: anoCalc,
    MES_NUM: x.MES_NUM,
    MES: `${anoCalc}-${x.MES_STR}`,
    QTD_CANCELAMENTOS: x.QTD_CANCELAMENTOS,
    VOLUME_MENSAL_CANCELADO_RS: x.VOLUME_MENSAL_CANCELADO_RS,
    MULTIPLICADOR_IMPACTO_ANO: 13 - x.MES_NUM,
    IMPACTO_ANO_RS: Math.round(x.VOLUME_MENSAL_CANCELADO_RS * (13 - x.MES_NUM) * 100) / 100,
  }));

  const totalQtd    = detalhe.reduce((s, x) => s + x.QTD_CANCELAMENTOS, 0);
  const totalVol    = detalhe.reduce((s, x) => s + x.VOLUME_MENSAL_CANCELADO_RS, 0);
  const totalImpact = detalhe.reduce((s, x) => s + x.IMPACTO_ANO_RS, 0);

  return { content: [{ type: 'text', text: JSON.stringify({
    ANO: anoCalc,
    QTD_CANCELAMENTOS_TOTAL: totalQtd,
    VOLUME_CANCELADO_RS:     Math.round(totalVol    * 100) / 100,
    IMPACTO_ANO_RS:          Math.round(totalImpact * 100) / 100,
    detalhe_por_mes:         detalhe,
  }, null, 2) }] };
});

// ─── Start ────────────────────────────────────────────────────────────────────
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('MCP Permanencia CVP iniciado');
}
main().catch(console.error);
