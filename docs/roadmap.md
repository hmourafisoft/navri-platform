# Navri Agentic Workspace — Roadmap

## Fase 0 — Foundation ✅

- [x] Monorepo `navri-agentic-workspace/` estruturado
- [x] `theia-app/` como base IDE (Eclipse Theia)
- [x] Extensão `navri-agentic-panel` (painel de status)
- [x] Integração de extensões via yarn workspaces
- [x] Documentação: visão, arquitetura, roadmap

---

## Fase 1 — Local First MVP (atual) ✅

**Objetivo:** Agent Builder funcional sem dependência de backend ou Control Plane.

### Concluído
- [x] `navri.config.json` — configuração de deployment mode
- [x] `navri-agent-builder` — extensão completa com UI
  - [x] Lista de agentes com cards e status
  - [x] Formulário multi-tab: Definição, Capacidades, Dados, Fluxo, Revisão
  - [x] Catálogo local: 8 skills, 4 MCPs, 4 templates, 4 domínios, 4 data products
  - [x] Workflow SE/ENTÃO com eventos e ações de negócio
  - [x] Ciclo de vida: draft → pending_approval → approved → published
  - [x] Persistência em localStorage (sem backend)
- [x] `INavriControlPlaneClient` + `LocalNavriControlPlaneClient`
- [x] `ILLMProvider` + `MockLLMProvider` (arquitectura LLM-agnóstica)
- [x] Placeholders estruturados para extensões futuras
- [x] Documentação atualizada (Local First + Control Plane desacoplado)

### Piloto CVP
- [ ] Deploy no ambiente restritivo CVP
- [ ] Validação UX com usuários de negócio
- [ ] Coleta de feedback sobre catálogo de skills e domínios
- [ ] Refinamento do workflow SE/ENTÃO baseado em casos reais

---

## Fase 2 — Local Core API

**Objetivo:** Backend .NET 8 funcional em `localhost:5080`.

### backend/navri-core-api
- [ ] Projeto .NET 8 ASP.NET Core
- [ ] `GET /api/health`
- [ ] `POST /api/license/validate` — licença local com criptografia
- [ ] `POST /api/heartbeat`
- [ ] `GET/POST /api/agents` — CRUD de agentes (substituindo localStorage)
- [ ] `GET /api/skills`, `/api/mcps`, `/api/templates`, `/api/business-domains`, `/api/data-products`
- [ ] `POST /api/agents/:id/submit-approval`
- [ ] `POST /api/agents/:id/publish`

### Integração IDE
- [ ] `NavriApiService` e `NavriAgentBuilderService` consumindo API real
- [ ] Fallback gracioso para localStorage quando API offline
- [ ] Indicador de conectividade na UI

---

## Fase 3 — Agent Runtime

**Objetivo:** Execução real de agentes com skills.

### backend/navri-agent-runtime
- [ ] Interface `ILLMProvider` com implementações:
  - [ ] Azure OpenAI
  - [ ] OpenAI
  - [ ] Anthropic Claude
  - [ ] Ollama (local)
- [ ] Skill executor: timeout, retry, log de execução
- [ ] Memória de conversa por sessão
- [ ] `POST /api/agent-runs` — execução síncrona + streaming
- [ ] Trigger de workflow por eventos (SE/ENTÃO → execução real)

### Extensions
- [ ] `navri-agent-runs` — painel de execuções com logs em tempo real
- [ ] Botão "Executar Agente" no Agent Builder
- [ ] Stream de output no IDE

---

## Fase 4 — MCP Registry e Data Discovery

**Objetivo:** MCPs e catálogo de dados funcionais.

### extensions/navri-mcp-registry
- [ ] UI para listar, adicionar, remover e testar MCP servers
- [ ] Auto-discovery de MCPs locais

### MCP Servers
- [ ] SQL Server MCP (leitura e validação)
- [ ] Filesystem MCP
- [ ] Document Reader MCP

### extensions/navri-data-discovery + backend/navri-data-catalog-service
- [ ] Discovery de schemas SQL Server
- [ ] Indexação vetorial de metadados
- [ ] `POST /api/data-discovery/search` — busca semântica

---

## Fase 5 — Governance e Control Plane

**Objetivo:** Governança corporativa e integração opcional com SaaS.

### extensions/navri-local-governance
- [ ] Workflow de aprovação com notificações locais
- [ ] Histórico de execuções com auditoria
- [ ] Políticas por skill e por agente

### Control Plane (HttpNavriControlPlaneClient)
- [ ] Ativação via `deploymentMode: "control_plane_enabled"` em navri.config.json
- [ ] Sincronização de agentes e skills
- [ ] Gestão multi-site de licenças
- [ ] Telemetria: `license_only`, `managed_service`, `full_managed`

---

## Fase 6 — Packaging e Distribuição

**Objetivo:** Produto pronto para on-premise corporativo.

- [ ] Instalador Windows (NSIS / WiX) — bundle IDE + Core API + Runtime
- [ ] Script de atualização automática (offline-capable)
- [ ] Docker Compose para desenvolvimento interno
- [ ] Integração Active Directory / LDAP
- [ ] Documentação de instalação on-premise (IT Ops)

---

## Catálogo Planejado — Expansões CVP

### Skills adicionais (Fase 3+)
- `compare_proposals` — comparação de propostas por critérios
- `calculate_risk_score` — scoring de risco baseado em dados
- `extract_sinistro_data` — extração estruturada de dados de sinistros
- `generate_coverage_report` — relatório de cobertura por produto

### MCPs adicionais (Fase 4+)
- `azure_blob_mcp` — acesso a blobs e documentos Azure
- `sharepoint_mcp` — leitura de documentos SharePoint
- `erp_mcp` — integração com sistema ERP

### Templates adicionais (Fase 3+)
- `Análise de Risco de Proposta`
- `Relatório de Inadimplência`
- `Auditoria de Qualidade de Dados`
- `Onboarding de Cliente`
