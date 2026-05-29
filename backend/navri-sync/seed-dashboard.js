#!/usr/bin/env node
/**
 * CVP AgentHub — Seed Dashboard de Permanência
 *
 * Cria um dashboard de exemplo no backend via POST /api/dashboards.
 * O frontend em /cvp-agente vai listá-lo e em /cvp-agente/dashboards/:id vai renderizá-lo.
 *
 * Uso:
 *   node backend/navri-sync/seed-dashboard.js
 *   node backend/navri-sync/seed-dashboard.js --api http://outro-host
 */

'use strict';

const http  = require('http');
const https = require('https');

// ─── Config ───────────────────────────────────────────────────────────────────
const args   = process.argv.slice(2);
const apiIdx = args.indexOf('--api');
const API_BASE = (apiIdx !== -1 ? args[apiIdx + 1] : null)
  || process.env.NAVRI_API_BASE
  || 'http://servicosstdev.caixavidaeprevidencia.intranet';

// ─── HTTP ─────────────────────────────────────────────────────────────────────
function request(method, url, body, timeoutMs = 10000) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const parsed  = new URL(url);
    const mod     = parsed.protocol === 'https:' ? https : http;
    const options = {
      method,
      hostname: parsed.hostname,
      port:     parsed.port || (parsed.protocol === 'https:' ? 443 : 80),
      path:     parsed.pathname + parsed.search,
      headers: {
        'Content-Type': 'application/json',
        'Accept':       'application/json',
        ...(payload ? { 'Content-Length': Buffer.byteLength(payload) } : {}),
      },
      timeout: timeoutMs,
    };
    const req = mod.request(options, res => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => {
        try   { resolve({ status: res.statusCode, body: JSON.parse(data) }); }
        catch { resolve({ status: res.statusCode, body: data }); }
      });
    });
    req.on('error',   reject);
    req.on('timeout', () => { req.destroy(); reject(new Error(`Timeout: ${url}`)); });
    if (payload) req.write(payload);
    req.end();
  });
}

const get  = url       => request('GET',  url);
const post = (url, b)  => request('POST', url, b);

// ─── Dados mock (espelho do PermanenciaDashboard.tsx) ─────────────────────────
const dados = {
  kpis: {
    totalContratos:   2_645_380,
    retencaoM6:       98.50,
    retencaoM12:      98.79,
    churnM12:         1.21,
    cancelamentosYtd: 5855,
    impactoAno:       2_972_987.45,
  },
  piramide: [
    { mes: 'M2',  pct: 99.62, churn: 0.38 },
    { mes: 'M3',  pct: 97.24, churn: 2.76 },
    { mes: 'M4',  pct: 97.20, churn: 2.80 },
    { mes: 'M5',  pct: 98.57, churn: 1.43 },
    { mes: 'M6',  pct: 98.50, churn: 1.50 },
    { mes: 'M7',  pct: 98.11, churn: 1.89 },
    { mes: 'M8',  pct: 97.78, churn: 2.22 },
    { mes: 'M9',  pct: 97.46, churn: 2.54 },
    { mes: 'M10', pct: 97.46, churn: 2.54 },
    { mes: 'M11', pct: 98.44, churn: 1.56 },
    { mes: 'M12', pct: 98.79, churn: 1.21 },
    { mes: 'M13', pct: 98.75, churn: 1.25 },
    { mes: 'M14', pct: 98.72, churn: 1.28 },
    { mes: 'M15', pct: 98.33, churn: 1.67 },
    { mes: 'M16', pct: 98.43, churn: 1.57 },
    { mes: 'M17', pct: 99.03, churn: 0.97 },
    { mes: 'M18', pct: 99.12, churn: 0.88 },
    { mes: 'M19', pct: 98.95, churn: 1.05 },
    { mes: 'M20', pct: 99.19, churn: 0.81 },
    { mes: 'M21', pct: 99.07, churn: 0.93 },
    { mes: 'M22', pct: 99.18, churn: 0.82 },
    { mes: 'M23', pct: 99.56, churn: 0.44 },
    { mes: 'M24', pct: 99.51, churn: 0.49 },
  ],
  pioresSafras: [
    { safra: '2025-07', contratos: 109940, retidos: 107151, churn: 2.54 },
    { safra: '2025-08', contratos: 104853, retidos: 102187, churn: 2.54 },
    { safra: '2025-09', contratos: 114007, retidos: 111480, churn: 2.22 },
    { safra: '2025-10', contratos: 109504, retidos: 107438, churn: 1.89 },
    { safra: '2025-02', contratos: 111761, retidos: 109894, churn: 1.67 },
    { safra: '2025-01', contratos: 108343, retidos: 106640, churn: 1.57 },
    { safra: '2025-11', contratos:  58233, retidos:  57321, churn: 1.57 },
    { safra: '2025-06', contratos: 111657, retidos: 109918, churn: 1.56 },
    { safra: '2025-03', contratos:  94546, retidos:  93338, churn: 1.28 },
    { safra: '2025-04', contratos:  97949, retidos:  96721, churn: 1.25 },
  ],
  coortes: [
    { cohort: '2024-05', mes: 'M24', contratos: 103134, retidos: 102631, pct: 99.51 },
    { cohort: '2024-06', mes: 'M23', contratos:  97698, retidos:  97266, pct: 99.56 },
    { cohort: '2024-07', mes: 'M22', contratos: 113447, retidos: 112519, pct: 99.18 },
    { cohort: '2024-08', mes: 'M21', contratos: 106643, retidos: 105656, pct: 99.07 },
    { cohort: '2024-09', mes: 'M20', contratos: 100970, retidos: 100156, pct: 99.19 },
    { cohort: '2024-10', mes: 'M19', contratos:  96404, retidos:  95390, pct: 98.95 },
    { cohort: '2024-11', mes: 'M18', contratos:  87693, retidos:  86923, pct: 99.12 },
    { cohort: '2024-12', mes: 'M17', contratos:  82224, retidos:  81426, pct: 99.03 },
    { cohort: '2025-01', mes: 'M16', contratos: 108343, retidos: 106640, pct: 98.43 },
    { cohort: '2025-02', mes: 'M15', contratos: 111761, retidos: 109894, pct: 98.33 },
    { cohort: '2025-03', mes: 'M14', contratos:  94546, retidos:  93338, pct: 98.72 },
    { cohort: '2025-04', mes: 'M13', contratos:  97949, retidos:  96721, pct: 98.75 },
    { cohort: '2025-05', mes: 'M12', contratos: 106262, retidos: 104979, pct: 98.79 },
    { cohort: '2025-06', mes: 'M11', contratos: 111657, retidos: 109918, pct: 98.44 },
    { cohort: '2025-07', mes: 'M10', contratos: 109940, retidos: 107151, pct: 97.46 },
    { cohort: '2025-08', mes: 'M9',  contratos: 104853, retidos: 102187, pct: 97.46 },
    { cohort: '2025-09', mes: 'M8',  contratos: 114007, retidos: 111480, pct: 97.78 },
    { cohort: '2025-10', mes: 'M7',  contratos: 109504, retidos: 107438, pct: 98.11 },
    { cohort: '2025-11', mes: 'M6',  contratos:  88581, retidos:  87256, pct: 98.50 },
    { cohort: '2025-12', mes: 'M5',  contratos:  87935, retidos:  86680, pct: 98.57 },
    { cohort: '2026-01', mes: 'M4',  contratos:  84864, retidos:  82492, pct: 97.20 },
    { cohort: '2026-02', mes: 'M3',  contratos:  85764, retidos:  83399, pct: 97.24 },
    { cohort: '2026-03', mes: 'M2',  contratos: 104293, retidos: 103893, pct: 99.62 },
    { cohort: '2026-04', mes: 'M1',  contratos:  84171, retidos:  84171, pct: 100.00 },
  ],
  cancelamentosDiarios: [
    { data: '20/04', qtd: 7,  volume: 812   },
    { data: '21/04', qtd: 5,  volume: 523   },
    { data: '22/04', qtd: 13, volume: 1548  },
    { data: '23/04', qtd: 4,  volume: 412   },
    { data: '24/04', qtd: 9,  volume: 987   },
    { data: '25/04', qtd: 6,  volume: 634   },
    { data: '28/04', qtd: 1,  volume: 89    },
    { data: '29/04', qtd: 8,  volume: 876   },
    { data: '30/04', qtd: 5,  volume: 512   },
    { data: '02/05', qtd: 7,  volume: 723   },
    { data: '05/05', qtd: 10, volume: 1102  },
    { data: '06/05', qtd: 6,  volume: 634   },
    { data: '07/05', qtd: 8,  volume: 876   },
    { data: '08/05', qtd: 5,  volume: 512   },
    { data: '09/05', qtd: 7,  volume: 723   },
    { data: '12/05', qtd: 4,  volume: 421   },
    { data: '13/05', qtd: 1,  volume: 53    },
    { data: '14/05', qtd: 10, volume: 1102  },
    { data: '15/05', qtd: 4,  volume: 412   },
    { data: '16/05', qtd: 4,  volume: 421   },
    { data: '19/05', qtd: 8,  volume: 812   },
  ],
  impactoMensal: [
    { mes: 'Jan/26', cancelamentos: 454,  volume: 49715.91,  multiplicador: 12, impacto: 596590.92   },
    { mes: 'Fev/26', cancelamentos: 5081, volume: 170431.80, multiplicador: 11, impacto: 1874749.80  },
    { mes: 'Mar/26', cancelamentos: 172,  volume: 29973.29,  multiplicador: 10, impacto: 299732.90   },
    { mes: 'Abr/26', cancelamentos: 148,  volume: 22434.87,  multiplicador: 9,  impacto: 201913.83   },
  ],
};

// ─── Payload para POST /api/dashboards ───────────────────────────────────────
const payload = {
  titDash:          'Dashboard de Permanência — Mai/2026',
  tipDash:          'permanencia',
  txtDadosJsonDash: JSON.stringify(dados),
  nomAgenteDash:    'PermanenciaAgent',
  txtPeriodoRefDash: 'Mai/2026',
};

// ─── Main ─────────────────────────────────────────────────────────────────────
async function main() {
  console.log('╔══════════════════════════════════════════╗');
  console.log('║  CVP AgentHub — Seed Dashboard v1.0      ║');
  console.log('╚══════════════════════════════════════════╝');
  console.log(`API: ${API_BASE}\n`);

  // Health check via GET /api/dashboards
  console.log('🔍 Verificando backend...');
  try {
    const health = await get(`${API_BASE}/api/dashboards`);
    if (health.status >= 500) throw new Error(`HTTP ${health.status}`);
    console.log(`  ✓ Backend acessível (HTTP ${health.status})\n`);
  } catch (e) {
    console.error(`  ✗ Backend inacessível: ${e.message}`);
    console.error(`    Verifique se a API está rodando em ${API_BASE}`);
    process.exit(1);
  }

  // POST /api/dashboards
  console.log('📊 Criando dashboard de exemplo...');
  try {
    const res = await post(`${API_BASE}/api/dashboards`, payload);

    if (res.status === 200 || res.status === 201) {
      const id = res.body?.entidade?.idDash ?? res.body?.Entidade?.IdDash ?? '?';
      console.log(`  ✓ Dashboard criado! ID #${id}`);
      console.log(`\n✅ Acesse no frontend:`);
      console.log(`   Lista:      /cvp-agente`);
      console.log(`   Dashboard:  /cvp-agente/dashboards/${id}\n`);
    } else {
      console.error(`  ✗ HTTP ${res.status}: ${JSON.stringify(res.body, null, 2)}`);
      process.exit(1);
    }
  } catch (e) {
    console.error(`  ✗ Erro ao criar dashboard: ${e.message}`);
    process.exit(1);
  }
}

main().catch(err => {
  console.error(`\n❌ Erro fatal: ${err.message}`);
  process.exit(1);
});
