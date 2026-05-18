# SDD — CVP Agent Studio Platform
**Spec-Driven Design Document**
**Versão:** 0.1 — MVP+
**Data:** 2026-05-17
**Status:** Em evolução

---

## 1. Visão Geral

O **CVP Agent Studio** é uma plataforma corporativa de criação, publicação, execução e governança de agentes de IA autônomos. Permite que times de negócio e engenharia definam agentes que operam sobre sistemas e dados da CVP — sem escrever código — e que esses agentes sejam testados localmente, aprovados por um governante e promovidos para execução autônoma em servidor.

### 1.1 Frase de Posicionamento

> *Um workspace desktop + plataforma servidor onde agentes de IA corporativos são criados, aprovados e executados de forma autônoma, governada e auditável.*

---

## 2. Componentes da Plataforma

```
┌─────────────────────────────────────────────────────────────┐
│                     CVP Agent Studio Platform                   │
│                                                             │
│  ┌─────────────────┐      ┌──────────────────────────────┐  │
│  │  Theia Desktop  │      │     Windows Server CVP       │  │
│  │  (Local)        │      │                              │  │
│  │                 │      │  ┌────────────────────────┐  │  │
│  │  Agent Builder  │ API  │  │  CVP.Sentinela.Api      │  │  │
│  │  Agents Panel   │─────▶│  │  (Gestão — .NET 8)     │  │  │
│  │  MCP Updater    │      │  └────────────────────────┘  │  │
│  └─────────────────┘      │  ┌────────────────────────┐  │  │
│                            │  │  CVP.AgentRuntime      │  │  │
│  ┌─────────────────┐      │  │  (Executor — .NET 8)   │  │  │
│  │  CVP Sentinela  │      │  └────────────────────────┘  │  │
│  │  Front (React)  │      │  ┌────────────────────────┐  │  │
│  │  Portal de      │      │  │  MCP Servers           │  │  │
│  │  Aprovação      │      │  │  (Node.js processes)   │  │  │
│  └─────────────────┘      │  └────────────────────────┘  │  │
│                            │  ┌────────────────────────┐  │  │
│                            │  │  SQL Server            │  │  │
│                            │  │  (cvp_agent schema)    │  │  │
│                            │  └────────────────────────┘  │  │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. Fases de Implementação

### FASE 0 — MVP (✅ Concluído)

**Objetivo:** Infraestrutura base funcionando — agentes e MCPs cadastrados e visíveis no desktop.

| # | Entrega | Status |
|---|---|---|
| 0.1 | Schema `cvp_agent` no SQL Server (TB_AGENTE, TB_MCP) | ✅ |
| 0.2 | API .NET 8 — CRUD de Agentes e MCPs | ✅ |
| 0.3 | Upload e distribuição de MCP binaries (BIN_SERVER_JS + checksum) | ✅ |
| 0.4 | Theia desktop — CVP Agents Panel (lista agentes/MCPs do backend) | ✅ |
| 0.5 | Theia desktop — Agent Builder (cria agentes, carrega do backend) | ✅ |
| 0.6 | MCP Updater (atualiza server.js automaticamente no startup) | ✅ |
| 0.7 | Colunas TXT_SKILLS, TXT_MCPS, TXT_DOMINIO em TB_AGENTE | ✅ |

---

### FASE 1 — Agent Runtime Local (🔲 Próxima)

**Objetivo:** Permitir executar e testar um agente localmente no desktop antes de publicar.

#### Spec 1.1 — Runtime Sandbox no Theia

**O que é:**
Um executor local dentro do Theia que instancia um agente, conecta aos MCPs e permite conversar com ele em uma aba de chat.

**Comportamento esperado:**
- Usuário abre um agente no Agent Builder
- Clica em "Testar Agente"
- Abre uma aba de chat local
- Digita uma pergunta — o agente responde usando suas tools (MCPs)
- O resultado do teste é exibido com o trace de execução (quais tools foram chamadas, com quais parâmetros, qual foi o retorno)

**Requisitos técnicos:**
- Extensão Theia: `navri-agent-runtime` (nova)
- Conectar ao MCP server local via stdio (já extraído pelo mcp-updater)
- Chamar LLM via API (usar `CodModeloAge` do agente)
- Exibir trace visual da execução

**Entregáveis:**
- [ ] Extensão `navri-agent-runtime` com widget de chat
- [ ] `AgentExecutor` — classe que orquestra LLM + MCP tool calls
- [ ] Visualizador de trace (steps de execução em tempo real)
- [ ] Botão "Testar" no Agent Builder que abre o runtime

---

#### Spec 1.2 — Push de Agente para o Backend

**O que é:**
Ao salvar/publicar um agente no Builder, ele é enviado ao backend via API (hoje só salva no localStorage).

**Comportamento esperado:**
- Usuário clica "Publicar Agente" no Agent Builder
- Agente é enviado via `POST /api/agentes` ao backend
- ID retornado pelo banco é associado ao agente local
- Status muda para `published`

**Requisitos técnicos:**
- Implementar `pushAgentToBackend()` no `NavriAgentBuilderService`
- Mudar `DEPLOYMENT_MODE` de `local_only` para `control_plane_enabled`
- Tratar conflitos (agente já existe → usar PUT)

**Entregáveis:**
- [ ] `pushAgentToBackend()` implementado
- [ ] `submitForApproval()` implementado — muda StaAge para 'P' (pendente)
- [ ] Feedback visual de sucesso/erro no Builder

---

### FASE 2 — Agent Runtime Servidor (🔲 Futuro)

**Objetivo:** Executar agentes publicados de forma autônoma e contínua no servidor Windows CVP.

#### Spec 2.1 — CVP.Web.Sentinela.AgentRuntime (novo projeto .NET)

**O que é:**
Um Windows Service .NET 8 que roda no servidor, monitora agentes publicados, os ativa e gerencia seus ciclos de execução.

**Comportamento esperado:**
- Sobe junto com o servidor
- Lê `TB_AGENTE WHERE StaAge = 'A'` (ativo/publicado)
- Para cada agente: carrega system prompt, skills, MCPs, LLM provider
- Extrai e lança os MCP servers correspondentes como processos Node.js filhos
- Aguarda triggers para executar cada agente
- Registra trace completo de cada execução

**Estrutura do projeto:**
```
CVP.Web.Sentinela.AgentRuntime/
├── Program.cs                    (Windows Service host)
├── Services/
│   ├── AgentHostService.cs       (monitora e ativa agentes)
│   ├── AgentExecutor.cs          (orquestra LLM + MCP)
│   └── McpProcessManager.cs      (gerencia processos Node.js)
├── LLM/
│   ├── ILlmClient.cs
│   ├── AnthropicClient.cs
│   └── AzureOpenAIClient.cs
└── Tracing/
    └── ExecutionTraceService.cs
```

**Entregáveis:**
- [ ] Projeto `CVP.Web.Sentinela.AgentRuntime` na solution
- [ ] `McpProcessManager` — extrai do banco, lança e monitora processos Node.js
- [ ] `AgentExecutor` — loop LLM + tool calls
- [ ] `ILlmClient` com implementações Anthropic e AzureOpenAI
- [ ] Registro de trace em `TB_EXECUCAO_AGENTE` (nova tabela)

---

#### Spec 2.2 — Trigger Engine

**O que é:**
Sistema que define quando um agente é acionado.

**Tipos de trigger:**
| Tipo | Exemplo | Implementação |
|---|---|---|
| `cron` | "Rodar todo dia às 8h" | `CronExpression` no .NET |
| `event` | "Quando novo aporte > 1M" | Polling SQL ou SQL Dependency |
| `webhook` | "Quando chamado via HTTP" | Endpoint na API |
| `manual` | "Acionar agora" | Endpoint na API |

**Entregáveis:**
- [ ] Campo `TxtTriggerAge` em TB_AGENTE (JSON com tipo e config)
- [ ] `TriggerEngine.cs` no AgentRuntime
- [ ] Endpoint `POST /api/agentes/{id}/acionar` (trigger manual)

---

#### Spec 2.3 — Orchestrator / Agent Router

**O que é:**
Endpoint HTTP que recebe perguntas livres e roteia para o agente mais adequado.

**Endpoints:**
```
POST /api/agent-hub/chat
    body: { pergunta, contexto?, usuarioId }
    → LLM roteador decide qual agente responde
    → executa o agente escolhido
    → retorna resposta + agente utilizado

POST /api/agent-hub/chat/{agentId}
    → direciona diretamente para um agente específico
```

**Entregáveis:**
- [ ] Controller `AgentHubController` na API
- [ ] `AgentRouterService` — LLM que escolhe o agente certo
- [ ] Integração com frontend CVP Sentinela (chat widget)

---

### FASE 3 — Governança e RBAC (🔲 Futuro)

**Objetivo:** Controlar quem cria, quem usa e quem aprova cada agente.

#### Spec 3.1 — Modelo de Usuários e Grupos

**Tabelas novas:**
```sql
TB_USUARIO_AGENTE    -- quem tem acesso a qual agente (uso/execução)
TB_GRUPO_AGENTE      -- grupos de acesso (ex: "squad-propostas", "ti-governanca")
TB_GRUPO_USUARIO     -- membros de cada grupo
TB_APROVACAO_AGENTE  -- histórico de aprovações com comentários
```

**Perfis:**
| Perfil | Pode fazer |
|---|---|
| `criador` | Criar e editar agentes próprios |
| `aprovador` | Aprovar/rejeitar agentes para produção |
| `operador` | Acionar agentes manualmente |
| `admin` | Tudo |

**Controle de download de agentes (MCP Updater):**
O `mcp-updater.js` que roda no startup do Theia desktop consulta a API antes de baixar cada MCP/agente. A API valida se o usuário/máquina tem permissão para aquele agente com base nos grupos:

```
GET /api/agentes/ativos
    → API verifica: usuário autenticado pertence a algum grupo com acesso?
        → retorna apenas agentes que esse usuário/grupo pode baixar e usar
        → agentes sem permissão não aparecem no desktop
```

Isso garante que:
- Um analista do squad de propostas só baixa agentes do seu domínio
- Um agente confidencial (ex: compliance) só aparece para o grupo autorizado
- O time de TI/governança vê todos

**Entregáveis:**
- [ ] Tabelas de governança no banco
- [ ] Endpoints de aprovação (`PUT /api/agentes/{id}/aprovar`)
- [ ] Portal de aprovação no CVP Sentinela Front
- [ ] Middleware de autorização por agente na API
- [ ] `GET /api/agentes/ativos` filtrado por grupo do usuário autenticado
- [ ] Autenticação no `mcp-updater.js` (token do usuário logado no Theia)

---

#### Spec 3.2 — Fluxo de Aprovação

**Fluxo de estados do agente:**
```
draft → pending_approval → approved → published → deprecated
                        ↘ rejected → draft
```

**Comportamento:**
- Criador clica "Enviar para Aprovação" no Builder
- Aprovador recebe notificação (email via MCP de email)
- Aprovador revisa no portal e aprova ou rejeita com comentário
- Se aprovado: AgentRuntime detecta novo agente publicado e o ativa

---

### FASE 4 — Observabilidade (🔲 Futuro)

**Objetivo:** Trace completo de cada execução de agente — o quê, quando, quem, resultado.

#### Spec 4.1 — Tabela de Execuções

```sql
TB_EXECUCAO_AGENTE
    IDT_EXECUCAO       INT IDENTITY PK
    IDT_AGENTE         INT FK
    DTH_INICIO         DATETIME
    DTH_FIM            DATETIME
    TXT_TRIGGER        VARCHAR(100)   -- tipo e origem do trigger
    TXT_INPUT          VARCHAR(MAX)   -- pergunta/contexto de entrada
    TXT_OUTPUT         VARCHAR(MAX)   -- resposta final
    STA_EXECUCAO       VARCHAR(1)     -- S=sucesso, E=erro, C=cancelado
    IDT_USUARIO        INT NULL       -- se acionado por usuário
    TXT_TERMINAL       VARCHAR(200)   -- identificador do terminal/sessão de origem
                                      -- ex: "desktop:usuario@maquina", "api:chat-session-xyz"
                                      -- permite rastrear ONDE cada execução foi originada
```

```sql
TB_STEP_EXECUCAO
    IDT_STEP           INT IDENTITY PK
    IDT_EXECUCAO       INT FK
    NUM_ORDEM          INT
    TXT_TIPO           VARCHAR(50)    -- llm_call, tool_call, tool_result
    TXT_TOOL           VARCHAR(100)   -- nome do MCP/tool chamado
    TXT_INPUT          VARCHAR(MAX)
    TXT_OUTPUT         VARCHAR(MAX)
    DTH_STEP           DATETIME
    NUM_DURACAO_MS     INT
```

**Rastreabilidade por terminal:**
Cada execução registra `TXT_TERMINAL` — a origem da chamada. Isso permite ao time de governança responder:
- *"Quais agentes foram usados neste desktop hoje?"*
- *"Qual sessão de chat originou esta execução?"*
- *"Quem acionou o agente de aportes às 14h?"*

#### Spec 4.2 — Dashboard de Observabilidade

**No CVP Sentinela Front:**
- Lista de execuções por agente com status
- Drill-down em cada execução mostrando o trace step a step
- Métricas: execuções por dia, taxa de sucesso, duração média
- Alertas de falha
- **Filtro por terminal/sessão** — ver tudo que aconteceu em um desktop específico
- **Filtro por usuário** — ver todas as execuções iniciadas por uma pessoa

---

### FASE 5 — Hub Central e CI/CD (🔲 Futuro)

**Objetivo:** Versionamento de agentes via Git e pipeline de deploy automatizado.

#### Spec 5.1 — Agent Registry (Git)

**Fluxo:**
```
Builder publica agente
    → serializa definição como YAML
    → abre PR no repositório cvp-agents-registry (Azure DevOps)
        → aprovador faz code review no DevOps
            → merge → pipeline CI valida agente
                → deploy automático via API
                    → AgentRuntime ativa
```

**Formato do agente versionado (YAML):**
```yaml
id: sentinela
version: 1.2.0
name: Sentinela
domain: propostas
llmProvider: azure-claude-sonnet-4-6
prompt: |
  Você monitora aportes acima de 1 milhão...
skills:
  - search_data_assets
  - create_sentinel_alert
mcps:
  - sentinela-sqlserver
  - email-mcp
trigger:
  type: cron
  expression: "0 8 * * 1-5"
```

---

## 4. Modelo de Dados — Estado Atual e Evolução

### 4.1 Tabelas existentes (MVP)

```
cvp_agent.TB_AGENTE
    IDT_AGENTE, COD_AGENTE, NOM_AGENTE, DES_AGENTE
    TXT_PROMPT_SISTEMA, COD_MODELO_LLM
    TXT_SKILLS, TXT_MCPS, TXT_DOMINIO
    STA_AGENTE (A=ativo, I=inativo)
    NOM_VERSAO, DTH_INCLUSAO, DTH_ALTERACAO

cvp_agent.TB_MCP
    IDT_MCP, COD_MCP, NOM_MCP, DES_MCP
    TXT_COMMAND, TXT_ARGS, TXT_CAPABILITIES
    BIN_SERVER_JS, TXT_CHECKSUM
    STA_MCP, NOM_VERSAO, DTH_INCLUSAO, DTH_ALTERACAO
```

### 4.2 Tabelas a criar por fase

| Fase | Tabela | Propósito |
|---|---|---|
| 2 | `TB_EXECUCAO_AGENTE` | Registro de cada execução (inclui TXT_TERMINAL para rastreio por origem) |
| 2 | `TB_STEP_EXECUCAO` | Trace step a step por execução |
| 2 | `TB_TRIGGER_AGENTE` | Configuração de triggers por agente |
| 3 | `TB_APROVACAO_AGENTE` | Histórico de aprovações com comentários |
| 3 | `TB_USUARIO_AGENTE` | Controle de acesso — quem usa qual agente |
| 3 | `TB_GRUPO_AGENTE` | Grupos de acesso (squads, times) |
| 3 | `TB_GRUPO_USUARIO` | Membros de cada grupo |

---

## 5. Topologia de Deployment

### 5.1 Servidor Windows CVP (Alvo Fase 2+)

```
C:\cvp-agenthub\
├── api\                    → CVP.Web.Sentinela.Api.exe
├── runtime\                → CVP.Web.Sentinela.AgentRuntime.exe
└── mcps\
    ├── sentinela-sqlserver\server.js
    ├── email-mcp\server.js
    └── cvp-datadiscovery\server.js

Pré-requisitos:
  - .NET 8 Runtime
  - Node.js 18+
  - SQL Server (VMWINDEV019\SRODEV)
  - Acesso à rede interna CVP
```

### 5.2 Desktop do Usuário (Fase 0 — atual)

```
%APPDATA%\cvp-agenthub\
├── mcps\
│   ├── sentinela-sqlserver\server.js
│   └── cvp-datadiscovery\server.js
└── settings.json

Theia Electron App (CVP Agent Studio)
  - Agent Builder
  - CVP Agents Panel
```

---

## 6. Decisões de Arquitetura

| Decisão | Escolha | Motivação |
|---|---|---|
| LLM | Claude (Anthropic) + Azure OpenAI | Multi-provider por agente via `CodModeloAge` |
| MCP Transport | stdio | Simples, sem porta de rede, sem conflito |
| MCP Storage | SQL Server VARBINARY | Distribuição centralizada, sem repositório separado |
| Agent Definition | JSON/YAML declarativo | Criado por negócio, não por devs |
| Runtime | Windows Service .NET 8 | Mesmo stack do backend, sem containers |
| Desktop | Eclipse Theia Electron | IDE extensível já adotado |
| Frontend Portal | React (CVP Sentinela Front) | Já existe, mesmo stack |

---

## 7. Roadmap Resumido

```
2026 Q2  ████████████░░░░░░░░░░░░░░░░  FASE 0 MVP ✅
2026 Q3  ░░░░░░░░████████████░░░░░░░░  FASE 1 Runtime Local + Push Backend
2026 Q4  ░░░░░░░░░░░░░░░░████████░░░░  FASE 2 AgentRuntime Servidor + Triggers
2027 Q1  ░░░░░░░░░░░░░░░░░░░░░███████  FASE 3 Governança + Aprovação
2027 Q2  ░░░░░░░░░░░░░░░░░░░░░░░░████  FASE 4+5 Observabilidade + Hub/CI/CD
```

---

## 8. Próximos Passos Imediatos (Fase 1)

Ordem de execução sugerida:

1. **Implementar `pushAgentToBackend()`** no `NavriAgentBuilderService`
   - `POST /api/agentes` ao salvar/publicar
   - Tratar retorno do ID do banco

2. **Criar extensão `navri-agent-runtime`** no Theia
   - Widget de chat simples
   - `AgentExecutor` com loop LLM + tool calls via MCP stdio

3. **Criar `CVP.Web.Sentinela.AgentRuntime`** na solution .NET
   - Windows Service básico
   - `McpProcessManager` — extrai do banco e lança Node.js
   - `AgentExecutor` server-side

4. **Criar `TB_EXECUCAO_AGENTE` e `TB_STEP_EXECUCAO`**
   - Script SQL de migração
   - Repository + Service + endpoints de leitura

5. **Trigger manual** via `POST /api/agentes/{id}/acionar`
   - Ponto de entrada mais simples antes do cron

---

*Documento vivo — atualizar a cada fase concluída.*
