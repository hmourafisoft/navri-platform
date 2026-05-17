# Navri Agentic Workspace — Arquitetura

## Camadas do Sistema

```
┌─────────────────────────────────────────────────────────────────────┐
│                  EXPERIENCE LAYER (Theia Extensions)                │
│                                                                     │
│  navri-agentic-panel   navri-agent-builder   navri-local-governance │
│  navri-mcp-registry    navri-data-discovery  navri-agent-runs       │
│  navri-business-domains                      navri-agent-marketplace │
└──────────────────────────┬──────────────────────────────────────────┘
                           │ HTTP (localhost:5080) — opcional no MVP
                           ▼
┌─────────────────────────────────────────────────────────────────────┐
│               LOCAL CORE API LAYER (.NET 8 / ASP.NET)               │
│                    backend/navri-core-api                           │
│                                                                     │
│  /api/health  /api/agents  /api/skills  /api/mcps                   │
│  /api/templates  /api/business-domains  /api/data-products          │
│  /api/agents/:id/submit-approval  /api/agents/:id/publish           │
└──────────────────────────┬──────────────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────────────┐
│               ORCHESTRATION LAYER (Agent Runtime)                    │
│                  backend/navri-agent-runtime                        │
│                                                                     │
│  ┌─────────────────┐  ┌──────────────┐  ┌────────────────────────┐ │
│  │   Orchestrator  │  │ Skill Executor│  │   Memory Manager       │ │
│  │ ReAct/Plan-Exec │  │ timeout/retry│  │ short/long term        │ │
│  └────────┬────────┘  └──────────────┘  └────────────────────────┘ │
└───────────┼─────────────────────────────────────────────────────────┘
            │
  ┌─────────┴──────────────────────────────────────────────┐
  │                                                         │
  ▼                                                         ▼
┌──────────────────────┐    ┌──────────────────────────────────────┐
│  LLM PROVIDER LAYER  │    │         MCP REGISTRY LAYER           │
│  (Plugável)          │    │                                      │
│                      │    │  sql_server_mcp (simulated)          │
│  ILLMProvider        │    │  filesystem_mcp (simulated)          │
│  ├ MockLLMProvider   │    │  document_reader_mcp (simulated)     │
│  ├ ClaudeProvider*   │    │  sentinel_mcp (disconnected)         │
│  ├ AzureOpenAI*      │    └──────────────────────────────────────┘
│  ├ OpenAI*           │
│  ├ Gemini*           │    ┌──────────────────────────────────────┐
│  └ OllamaProvider*   │    │      DATA PRODUCT LAYER              │
│                      │    │                                      │
│  * Phase 2           │    │  dp_proposta / dp_pagamento          │
└──────────────────────┘    │  dp_cliente  / dp_sinistro           │
                            └──────────────────────────────────────┘
                                          │
                            ┌─────────────▼────────────────────────┐
                            │    DATA CATALOG SERVICE               │
                            │    backend/navri-data-catalog-service │
                            │    (Phase 2: discovery automático)    │
                            └──────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│         GOVERNANCE LAYER                                            │
│                                                                     │
│  MVP: Aprovação local (draft → pending → approved → published)      │
│  Phase 2: Control Plane SaaS (multi-site, multi-tenant)            │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│         CONTROL PLANE (Opcional / Phase 2)                          │
│         SaaS Externo — NÃO consumido no MVP                         │
│                                                                     │
│  INavriControlPlaneClient                                           │
│  ├ LocalNavriControlPlaneClient   ← MVP (catálogo local)           │
│  └ HttpNavriControlPlaneClient    ← Phase 2 (SaaS)                 │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Deployment Mode

Configurado em `navri.config.json`:

```json
{
  "deploymentMode": "local_only"
}
```

### `local_only` (MVP)
- `LocalNavriControlPlaneClient` serve catálogo local
- Agentes persistidos em localStorage do Electron
- Nenhuma chamada externa
- Funciona sem internet e sem backend

### `control_plane_enabled` (Phase 2)
- `HttpNavriControlPlaneClient` consome SaaS
- Sincronização de agentes, skills, licenças
- Telemetria configurável

A troca de modo é uma **mudança de config**, não de código.

---

## Separação: Orquestrador vs LLM

```
┌────────────────────────────────────┐
│         Navri Orchestrator         │
│  • Decide QUANDO chamar a LLM      │
│  • Define o PROMPT com contexto    │
│  • Interpreta a RESPOSTA           │
│  • Executa TOOLS/SKILLS            │
│  • Mantém ESTADO e MEMÓRIA         │
└──────────────┬─────────────────────┘
               │ ILLMProvider.complete(prompt)
               ▼
┌────────────────────────────────────┐
│        LLM Provider (Plugável)     │
│  Recebe prompt → retorna texto     │
│  Não conhece agentes ou skills     │
└────────────────────────────────────┘
```

---

## Navri Agent Builder — Fluxo de Dados

```
Usuário de Negócio
        │
        ▼
[navri-agent-builder Extension]
  ├ AgentListPanel (localStorage)
  └ AgentFormPanel
       ├ InfoTab      ← nome, descrição, objetivo, domínio, template
       ├ SkillsTab    ← catálogo local de skills (LocalControlPlaneClient)
       ├ DataTab      ← produtos de dados + MCPs disponíveis
       ├ WorkflowTab  ← regras SE/ENTÃO mapeadas a skills
       └ ReviewTab    ← status + ações (salvar/aprovar/publicar)
              │
              ▼
   NavriAgentBuilderService
       ├ getCatalog() → LOCAL_CATALOG
       ├ loadAgents() → localStorage
       ├ saveAgents() → localStorage
       └ getDeploymentMode() → 'local_only'
              │
              ▼ (Phase 2)
   HttpNavriControlPlaneClient → POST /v1/agents
```

---

## Skill Registry

Cada skill tem um manifesto com:
- Entradas/saídas tipadas
- MCPs que requer
- Políticas de execução (timeout, retry)
- Rastreabilidade e auditoria

Skills são versionadas e independentes da LLM usada.

---

## Modos de Telemetria

| Modo | Dados Enviados | Uso |
|---|---|---|
| `offline_grace` | Nenhum | Air-gapped, sem internet |
| `license_only` | Heartbeat + validade | On-premise com acesso mínimo |
| `managed_service` | Licença + métricas anonimizadas | Contrato de suporte |
| `full_managed` | Tudo + logs de erros | Ambientes gerenciados |

Configurado em `navri.config.json > telemetry.mode`.

---

## Extensões por Painel (Roadmap)

| Extensão | Painel | Status |
|---|---|---|
| `navri-agentic-panel` | Navri Agents (status geral) | ✅ MVP |
| `navri-agent-builder` | Agent Builder | ✅ MVP |
| `navri-mcp-registry` | MCP Registry | placeholder |
| `navri-data-discovery` | Data Discovery | placeholder |
| `navri-governance` | Governance | placeholder |
| `navri-business-domains` | Business Domains | placeholder |
| `navri-agent-runs` | Agent Runs | placeholder |
| `navri-agent-marketplace` | Agent Marketplace | placeholder |
| `navri-local-governance` | Local Governance | placeholder |
