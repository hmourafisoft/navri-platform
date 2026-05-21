# Navri Agentic Workspace

Plataforma de agentes de IA para análise de dados da Caixa Vida e Previdência (CVP), construída sobre Eclipse Theia (Electron) com integração a modelos Claude via Azure AI.

---

## ⚠️ CONFIGURAÇÃO OBRIGATÓRIA ANTES DE INICIAR

### 1. Criar o arquivo `settings.json`

O arquivo `theia-app/applications/electron/data/user-data/settings.json` **não está versionado** pois contém chaves de API e caminhos locais sensíveis.

**Ele precisa existir para a plataforma funcionar.**

Copie o template e preencha com seus dados:

```bash
cp theia-app/applications/electron/data/user-data/settings.template.json \
   theia-app/applications/electron/data/user-data/settings.json
```

### 2. Preencher os campos no `settings.json`

Abra o arquivo copiado e substitua todos os placeholders:

| Placeholder | O que preencher |
|-------------|-----------------|
| `<SEU_RECURSO>` | Nome do recurso Azure AI (ex: `meu-recurso.services.ai.azure.com`) |
| `<SUA_CHAVE_API_AZURE>` | Chave de API do Azure AI Foundry / Azure OpenAI |
| `<CAMINHO_ABSOLUTO>` | Caminho absoluto até a raiz do repositório (ex: `C:/repo/navri-platform`) |

**Exemplo de caminho dos MCPs preenchido:**
```json
"args": ["C:/repo/navri-platform/backend/mcp-permanencia/server.js"]
```

> **Nunca commite o `settings.json`** — ele está no `.gitignore` por conter credenciais.

---

## Arquitetura

```
navri-agentic-workspace-main/
├── extensions/
│   ├── navri-agent-builder/      # Painel lateral de gerenciamento de agentes/MCPs
│   └── navri-agentic-panel/      # Renderer de gráficos (navri-chart) e painel principal
├── backend/
│   ├── mcp-sqlserver-sentinela/  # MCP: queries SQL Server (Sentinela/Vendas)
│   ├── mcp-datadiscovery/        # MCP: exploração de bancos de dados CVP
│   └── mcp-permanencia/          # MCP: análise de permanência e churn comercial
└── theia-app/
    └── applications/electron/
        ├── data/user-data/
        │   ├── settings.template.json   <- copie para settings.json
        │   └── prompt-templates/
        │       └── customAgents.yml     <- definição dos agentes CVP
        └── lib/frontend/               <- bundles patchados (versionados)
```

---

## Agentes disponíveis

| Agente | Descrição |
|--------|-----------|
| **CVP Orchestrator** | Roteador central — analisa a intenção e delega ao agente correto |
| **VendasAgent** | Dados de vendas CVP — PD_VENDA_VIDA, produtos, canais, prêmios |
| **Sentinela** | Monitoramento — cria views e regras de alerta no banco SENTINELA |
| **DataDiscovery** | Exploração de 20+ servidores SQL Server CVP |
| **PermanenciaAgent** | Permanência e churn — pirâmide, coortes, cancelamentos, impacto financeiro |

---

## MCPs (Model Context Protocol)

Cada MCP é um servidor Node.js que expõe ferramentas SQL Server para os agentes:

### mcp-sqlserver-sentinela
Acesso ao servidor `SQL14\dmcvp` — bancos SENTINELA, DMDB49.

### mcp-datadiscovery
Explora os 20+ servidores SQL Server CVP. Suporta paginação (`limit`/`offset`) e descoberta semântica de relacionamentos.

### mcp-permanencia
Análise de permanência sobre `TB_VIDA_COBRANCA_CONSOLIDADA` (DMDB47).
Ferramentas: `kpis_permanencia`, `piramide_permanencia`, `cohort_permanencia`, `cancelamentos_diarios`, `impacto_faturamento_ano`.

---

## Instalação

### Pré-requisitos
- Node.js 18+
- Windows (os MCPs usam PowerShell para conectar ao SQL Server via Windows Authentication)
- Acesso aos servidores SQL Server CVP (Windows Auth)
- Conta Azure AI com modelos Claude configurados

### Passos

```bash
# 1. Clone o repositório
git clone https://github.com/hmourafisoft/navri-platform.git
cd navri-platform

# 2. Configure o settings.json (OBRIGATÓRIO — ver seção acima)
cp theia-app/applications/electron/data/user-data/settings.template.json \
   theia-app/applications/electron/data/user-data/settings.json
# Edite o settings.json com suas credenciais e caminhos

# 3. Instale dependências do Theia
cd theia-app
yarn install

# 4. Instale dependências dos MCPs
cd ../backend/mcp-sqlserver-sentinela && npm install
cd ../mcp-datadiscovery && npm install
cd ../mcp-permanencia && npm install

# 5. Inicie o Theia Electron
cd ../../theia-app
yarn theia:electron
```

---

## Desenvolvimento

### Editar agentes e prompts
Os agentes são definidos em YAML — não requer rebuild:
```
theia-app/applications/electron/data/user-data/prompt-templates/customAgents.yml
```

### Editar MCPs
Os MCPs são Node.js puro em `backend/`. Após editar, reinicie o MCP no Theia:
`Ctrl+Shift+P` -> `MCP: Stop Server` -> `MCP: Start Server`

### Editar bundles patchados
Os arquivos em `theia-app/applications/electron/lib/frontend/` que começam com `extensions_navri-*` ou `vendors-*` são bundles webpack patchados diretamente. Alterações nesses arquivos são versionadas.

---

## Licença

Uso interno — Caixa Vida e Previdência (CVP).
