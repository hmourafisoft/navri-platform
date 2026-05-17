# Navri Agentic Workspace — Visão do Produto

## O que é o Navri

O **Navri Agentic Workspace** é uma IDE corporativa agêntica para Windows/on-premise, construída sobre o Eclipse Theia. Ela permite que desenvolvedores, engenheiros de dados, arquitetos e **usuários de negócio** criem, gerenciem e governem agentes de IA — sem depender de infraestrutura cloud ou de um Control Plane externo.

O Navri é **Local First** por design. O MVP funciona 100% offline, sem internet, sem SaaS externo.

---

## Modelo Local First

O Navri opera em dois modos:

### `local_only` (MVP / Piloto CVP)
- Catálogo local de skills, MCPs, templates e domínios
- Agentes criados e persistidos localmente
- Sem comunicação com Control Plane
- Sem dependência de nuvem ou internet
- Aprovação de agentes simulada localmente

### `control_plane_enabled` (Fase 2)
- Sincronização de agentes, skills, MCPs e licenças com o Navri Control Plane SaaS
- Telemetria configurável (license_only, managed_service, full_managed)
- Multi-tenant e multi-site

O modo é configurado em `navri.config.json`. A interface **não muda** entre os modos — a camada de controle é transparente para o usuário.

---

## Modelo Operacional Federado

### Núcleo Central (TI / Arquitetura)
- Cria e publica skills corporativas
- Configura MCPs e conectores
- Define templates aprovados
- Define produtos de dados autorizados
- Estabelece padrões de governança

### Usuário de Negócio (Self-Service)
- Monta agentes usando skills e templates disponíveis
- Escolhe domínio e produtos de dados
- Define regras de negócio em linguagem SE/ENTÃO
- Submete agente para aprovação
- Publica localmente após aprovação

O usuário de negócio **não vê** Semantic Kernel, MCP protocol ou detalhes de LLM. Ele modela **negócio**, não IA.

---

## Princípios Fundamentais

### LLM Agnostic
O Navri não está acoplado a nenhum provider de modelo. Claude, Azure OpenAI, OpenAI, Gemini, Ollama e modelos locais são **providers plugáveis** via interface `ILLMProvider`. A identidade do produto está na **orquestração e nas skills**, não no modelo.

### Skills pertencem ao Navri
Uma skill é uma unidade de capacidade registrada no **Navri Skill Registry**. Ela define entrada/saída tipada, ferramentas/MCPs que pode usar, políticas de execução e rastreabilidade. Skills existem independentemente de qual LLM está sendo usada.

### Agentes são orquestrados, não gerados
O runtime do Navri gerencia o ciclo de vida, memória e governança de cada agente. A LLM é um serviço de geração de texto — a inteligência vem das **skills** e da **lógica de orquestração**.

### Dados como cidadãos de primeira classe
O Navri integra nativamente com catálogos de dados e produtos de dados corporativos. Agentes têm acesso contextual a metadados sem que o usuário precise descrever manualmente a fonte.

### On-premise e governança corporativa
- Dados não saem da rede
- LLMs locais disponíveis para cenários sensíveis
- Auditoria completa de ações de agentes
- Licenças e identidade gerenciadas internamente

---

## Status do Agente (Ciclo de Vida)

```
draft → pending_approval → approved → published
```

No MVP (local_only), a aprovação é local. Na Fase 2, haverá workflow de aprovação via Control Plane com notificações para gestores.

---

## Personas

| Persona | Uso Principal |
|---|---|
| **Engenheiro de Dados** | Agents para discovery, transformação e catalogação |
| **Desenvolvedor** | Agents para code review, análise de impacto, geração de SQL |
| **Arquiteto** | Governança de APIs, diagramas automáticos, qualidade de dados |
| **Analista de Negócios** | Queries em linguagem natural, regras SE/ENTÃO, relatórios |
| **Administrador** | Gestão de licenças, telemetria, configuração de LLM providers |

---

## Theia como Foundation

O Eclipse Theia é apenas a **camada de IDE**. O Navri não modifica o core do Theia — todo comportamento proprietário existe em extensões independentes sob `extensions/`.
