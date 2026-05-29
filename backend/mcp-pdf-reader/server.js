#!/usr/bin/env node
/**
 * MCP Server — Leitura de PDF
 * Extrai texto de arquivos PDF locais para uso nos agentes CVP.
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
  return path.resolve(__dirname, '../../theia-app/node_modules');
}
const THEIA_MODULES = findTheiaModules();
const LOCAL_MODULES = path.resolve(__dirname, 'node_modules');

const { McpServer }            = require(path.join(THEIA_MODULES, '@modelcontextprotocol/sdk/dist/cjs/server/mcp.js'));
const { StdioServerTransport } = require(path.join(THEIA_MODULES, '@modelcontextprotocol/sdk/dist/cjs/server/stdio.js'));
const { z }                    = require(path.join(THEIA_MODULES, 'zod'));
const pdfParse                 = require(path.join(LOCAL_MODULES, 'pdf-parse'));

// ─── MCP Server ───────────────────────────────────────────────────────────────
const server = new McpServer({ name: 'cvp-pdf-reader', version: '1.0.0' });

// ── Tool: ler_pdf ─────────────────────────────────────────────────────────────
server.registerTool('ler_pdf', {
  description: `Lê um arquivo PDF pelo caminho absoluto e retorna o texto extraído completo.
Use quando o usuário fornecer o caminho de um PDF para análise.
Retorna: texto completo, número de páginas e metadados do documento.`,
  inputSchema: {
    caminho: z.string().describe('Caminho absoluto do arquivo PDF. Ex: C:/docs/relatorio.pdf'),
  },
}, async ({ caminho }) => {
  try {
    if (!fs.existsSync(caminho)) {
      return { content: [{ type: 'text', text: `Erro: arquivo não encontrado em "${caminho}"` }] };
    }

    const ext = path.extname(caminho).toLowerCase();
    if (ext !== '.pdf') {
      return { content: [{ type: 'text', text: `Erro: o arquivo "${path.basename(caminho)}" não é um PDF (extensão: ${ext || 'sem extensão'})` }] };
    }

    const buffer = fs.readFileSync(caminho);
    const data   = await pdfParse(buffer);

    const meta = [];
    if (data.info?.Title)    meta.push(`Título: ${data.info.Title}`);
    if (data.info?.Author)   meta.push(`Autor: ${data.info.Author}`);
    if (data.info?.Subject)  meta.push(`Assunto: ${data.info.Subject}`);
    if (data.info?.Creator)  meta.push(`Criado por: ${data.info.Creator}`);

    const resultado = [
      `📄 Arquivo: ${path.basename(caminho)}`,
      `📃 Páginas: ${data.numpages}`,
      meta.length > 0 ? `ℹ️ Metadados:\n${meta.map(m => `  ${m}`).join('\n')}` : '',
      ``,
      `── TEXTO EXTRAÍDO ──────────────────────────────────────`,
      data.text.trim(),
    ].filter(Boolean).join('\n');

    return { content: [{ type: 'text', text: resultado }] };

  } catch (err) {
    return { content: [{ type: 'text', text: `Erro ao ler o PDF: ${err.message}` }] };
  }
});

// ── Tool: ler_pdf_paginas ─────────────────────────────────────────────────────
server.registerTool('ler_pdf_paginas', {
  description: `Lê páginas específicas de um PDF e retorna apenas o texto dessas páginas.
Use quando o PDF for muito grande e o usuário quiser analisar apenas um trecho.`,
  inputSchema: {
    caminho:    z.string().describe('Caminho absoluto do arquivo PDF'),
    pagina_ini: z.number().int().min(1).describe('Primeira página a extrair (começa em 1)'),
    pagina_fim: z.number().int().min(1).describe('Última página a extrair (inclusive)'),
  },
}, async ({ caminho, pagina_ini, pagina_fim }) => {
  try {
    if (!fs.existsSync(caminho)) {
      return { content: [{ type: 'text', text: `Erro: arquivo não encontrado em "${caminho}"` }] };
    }

    const buffer = fs.readFileSync(caminho);

    // pdf-parse suporta opção pagerender para capturar texto por página
    const paginas = [];
    const opcoes = {
      pagerender: function(pageData) {
        return pageData.getTextContent().then(function(textContent) {
          const texto = textContent.items.map(item => item.str).join(' ');
          paginas.push(texto);
          return texto;
        });
      }
    };

    await pdfParse(buffer, opcoes);

    const total = paginas.length;
    const ini   = Math.max(0, pagina_ini - 1);
    const fim   = Math.min(total, pagina_fim);

    if (ini >= total) {
      return { content: [{ type: 'text', text: `Erro: o PDF tem ${total} páginas, mas foi solicitado a partir da página ${pagina_ini}.` }] };
    }

    const textoPaginas = paginas.slice(ini, fim);
    const resultado = [
      `📄 Arquivo: ${path.basename(caminho)} (${total} páginas no total)`,
      `📃 Exibindo páginas ${ini + 1} a ${Math.min(fim, total)}:`,
      ``,
      `── TEXTO EXTRAÍDO ──────────────────────────────────────`,
      ...textoPaginas.map((t, i) => `\n[Página ${ini + i + 1}]\n${t.trim()}`),
    ].join('\n');

    return { content: [{ type: 'text', text: resultado }] };

  } catch (err) {
    return { content: [{ type: 'text', text: `Erro ao ler o PDF: ${err.message}` }] };
  }
});

// ── Tool: info_pdf ────────────────────────────────────────────────────────────
server.registerTool('info_pdf', {
  description: `Retorna apenas os metadados e número de páginas de um PDF, sem extrair o texto.
Use para inspecionar o documento antes de decidir quais páginas ler.`,
  inputSchema: {
    caminho: z.string().describe('Caminho absoluto do arquivo PDF'),
  },
}, async ({ caminho }) => {
  try {
    if (!fs.existsSync(caminho)) {
      return { content: [{ type: 'text', text: `Erro: arquivo não encontrado em "${caminho}"` }] };
    }

    const buffer = fs.readFileSync(caminho);
    // Lê apenas a primeira página para obter metadados rapidamente
    const data   = await pdfParse(buffer, { max: 1 });

    const info = data.info ?? {};
    const linhas = [
      `📄 Arquivo: ${path.basename(caminho)}`,
      `📃 Total de páginas: ${data.numpages}`,
      `📦 Tamanho: ${(fs.statSync(caminho).size / 1024).toFixed(1)} KB`,
      ``,
      `── METADADOS ───────────────────────────────────────────`,
      info.Title    ? `Título:    ${info.Title}`    : null,
      info.Author   ? `Autor:     ${info.Author}`   : null,
      info.Subject  ? `Assunto:   ${info.Subject}`  : null,
      info.Creator  ? `Criador:   ${info.Creator}`  : null,
      info.Producer ? `Produzido: ${info.Producer}` : null,
      info.CreationDate ? `Criado em: ${info.CreationDate}` : null,
    ].filter(Boolean).join('\n');

    return { content: [{ type: 'text', text: linhas }] };

  } catch (err) {
    return { content: [{ type: 'text', text: `Erro ao inspecionar o PDF: ${err.message}` }] };
  }
});

// ─── Start ────────────────────────────────────────────────────────────────────
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch(err => {
  process.stderr.write(`Erro fatal MCP pdf-reader: ${err.message}\n`);
  process.exit(1);
});
