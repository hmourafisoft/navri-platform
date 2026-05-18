import * as React from 'react';
import { injectable, inject, postConstruct } from '@theia/core/shared/inversify';
import { ReactWidget } from '@theia/core/lib/browser/widgets/react-widget';
import { NavriAgentBuilderService } from './navri-agent-builder-service';
import {
    NavriAgentDefinition,
    AgentStatus,
    NavriLocalCatalog,
    WorkflowRule,
    WorkflowEventDef,
    DeploymentMode,
} from '../common/navri-agent-builder-types';
import { WORKFLOW_EVENTS, WORKFLOW_ACTIONS } from './navri-local-catalog';

// ─── Widget (Theia class) ────────────────────────────────────────────────────

@injectable()
export class NavriAgentBuilderWidget extends ReactWidget {

    static readonly ID = 'navri-agent-builder';
    static readonly LABEL = 'Agent Builder';

    @inject(NavriAgentBuilderService)
    protected readonly service: NavriAgentBuilderService;

    protected currentView: 'list' | 'form' = 'list';
    protected editingAgentId: string | undefined;
    protected agents: NavriAgentDefinition[] = [];

    @postConstruct()
    protected navriBuilderInit(): void {
        this.id = NavriAgentBuilderWidget.ID;
        this.title.label = NavriAgentBuilderWidget.LABEL;
        this.title.caption = 'Navri Agent Builder';
        this.title.closable = true;
        this.title.iconClass = 'navri-builder-icon';
        this.addClass('navri-builder-container');
        this.agents = this.service.loadAgents();
        this.update();
        // Enriquece catálogo de MCPs e agentes com dados reais do backend (async, sem bloquear render)
        Promise.all([
            this.service.refreshMcpsFromApi(),
            this.service.refreshAgentesFromApi(),
        ]).then(() => {
            // Merge backend agents: backend sobrescreve locais com mesmo id; novos são adicionados
            const backendAgents = this.service.getBackendAgents();
            if (backendAgents.length > 0) {
                const localById = new Map(this.agents.map(a => [a.id, a]));
                for (const ba of backendAgents) {
                    if (!localById.has(ba.id)) {
                        localById.set(ba.id, ba);
                    }
                }
                this.agents = Array.from(localById.values());
            }
            this.update();
        }).catch(() => { /* fallback local */ });
    }

    protected saveAgent(agent: NavriAgentDefinition): void {
        const idx = this.agents.findIndex(a => a.id === agent.id);
        if (idx >= 0) {
            this.agents = this.agents.map(a => a.id === agent.id ? agent : a);
        } else {
            this.agents = [...this.agents, agent];
        }
        this.service.saveAgents(this.agents);
        this.currentView = 'list';
        this.editingAgentId = undefined;
        this.update();
    }

    protected deleteAgent(id: string): void {
        const agent = this.agents.find(a => a.id === id);
        const name = agent?.name ?? 'este agente';
        if (!window.confirm(`Excluir "${name}"? Esta ação não pode ser desfeita.`)) {
            return;
        }
        this.agents = this.agents.filter(a => a.id !== id);
        this.service.saveAgents(this.agents);
        this.update();
    }

    protected startCreate(): void {
        this.editingAgentId = undefined;
        this.currentView = 'form';
        this.update();
    }

    protected startEdit(id: string): void {
        this.editingAgentId = id;
        this.currentView = 'form';
        this.update();
    }

    protected showList(): void {
        this.currentView = 'list';
        this.editingAgentId = undefined;
        this.update();
    }

    protected render(): React.ReactNode {
        const catalog = this.service.getCatalog();
        const deploymentMode = this.service.getDeploymentMode();

        if (this.currentView === 'list') {
            return (
                <AgentListPanel
                    agents={this.agents}
                    catalog={catalog}
                    deploymentMode={deploymentMode}
                    onNew={() => this.startCreate()}
                    onEdit={(id) => this.startEdit(id)}
                    onDelete={(id) => this.deleteAgent(id)}
                />
            );
        }

        const initialAgent = this.editingAgentId
            ? this.agents.find(a => a.id === this.editingAgentId)
            : undefined;

        return (
            <AgentFormPanel
                key={this.editingAgentId ?? '__new__'}
                initialAgent={initialAgent}
                catalog={catalog}
                deploymentMode={deploymentMode}
                onSave={(agent) => this.saveAgent(agent)}
                onBack={() => this.showList()}
            />
        );
    }
}

// ─── Agent List Panel ────────────────────────────────────────────────────────

interface AgentListPanelProps {
    agents: NavriAgentDefinition[];
    catalog: NavriLocalCatalog;
    deploymentMode: DeploymentMode;
    onNew: () => void;
    onEdit: (id: string) => void;
    onDelete: (id: string) => void;
}

function AgentListPanel({ agents, catalog, deploymentMode, onNew, onEdit, onDelete }: AgentListPanelProps): React.ReactElement {
    const [search, setSearch] = React.useState('');

    const filtered = agents.filter(a =>
        a.name.toLowerCase().includes(search.toLowerCase()) ||
        a.businessDomain.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className='navri-builder-panel'>
            <div className='navri-builder-header'>
                <div className='navri-builder-logo'>
                    <span className='navri-builder-logo-mark'>◈</span>
                    <div>
                        <div className='navri-builder-title'>Agent Builder</div>
                        <div className='navri-builder-subtitle'>Navri Agentic Workspace</div>
                    </div>
                </div>
                <button className='navri-btn-new' onClick={onNew}>
                    + Novo Agente
                </button>
            </div>

            <div className='navri-mode-badge'>
                <span className='navri-mode-dot' />
                {deploymentMode === 'local_only' ? 'Local First · Sem Control Plane' : 'Control Plane conectado'}
            </div>

            <div className='navri-search-bar'>
                <span className='navri-search-icon'>⌕</span>
                <input
                    className='navri-search-input'
                    placeholder='Buscar agentes...'
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>

            {filtered.length === 0 ? (
                <EmptyAgentState onNew={onNew} hasSearch={search.length > 0} />
            ) : (
                <div className='navri-agent-list'>
                    {filtered.map(agent => (
                        <AgentCard
                            key={agent.id}
                            agent={agent}
                            catalog={catalog}
                            onEdit={() => onEdit(agent.id)}
                            onDelete={() => onDelete(agent.id)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

function EmptyAgentState({ onNew, hasSearch }: { onNew: () => void; hasSearch: boolean }): React.ReactElement {
    return (
        <div className='navri-empty-state'>
            <div className='navri-empty-icon'>◈</div>
            {hasSearch ? (
                <div className='navri-empty-text'>Nenhum agente encontrado.</div>
            ) : (
                <>
                    <div className='navri-empty-text'>Nenhum agente criado ainda.</div>
                    <div className='navri-empty-sub'>Crie seu primeiro agente corporativo.</div>
                    <button className='navri-btn-new' onClick={onNew}>+ Novo Agente</button>
                </>
            )}
        </div>
    );
}

interface AgentCardProps {
    agent: NavriAgentDefinition;
    catalog: NavriLocalCatalog;
    onEdit: () => void;
    onDelete: () => void;
}

const STATUS_CONFIG: Record<AgentStatus, { label: string; cls: string }> = {
    draft: { label: 'Rascunho', cls: 'status-draft' },
    pending_approval: { label: 'Aguardando Aprovação', cls: 'status-pending' },
    approved: { label: 'Aprovado', cls: 'status-approved' },
    published: { label: 'Publicado', cls: 'status-published' },
};

function AgentCard({ agent, catalog, onEdit, onDelete }: AgentCardProps): React.ReactElement {
    const status = STATUS_CONFIG[agent.status];
    const domain = catalog.domains.find(d => d.id === agent.businessDomain);
    const skillNames = agent.skills
        .map(id => catalog.skills.find(s => s.id === id)?.name ?? id)
        .slice(0, 3);

    return (
        <div className={`navri-agent-card navri-card-${agent.status}`}>
            <div className='navri-card-header'>
                <div className='navri-card-domain-icon'>{domain?.icon ?? '◈'}</div>
                <div className='navri-card-meta'>
                    <div className='navri-card-name'>{agent.name}</div>
                    <div className='navri-card-domain'>{domain?.name ?? agent.businessDomain}</div>
                </div>
                <span className={`navri-status-badge ${status.cls}`}>{status.label}</span>
            </div>
            <div className='navri-card-desc'>{agent.description}</div>
            <div className='navri-card-tags'>
                {skillNames.map(s => (
                    <span key={s} className='navri-tag navri-tag-skill'>{s}</span>
                ))}
                {agent.skills.length > 3 && (
                    <span className='navri-tag navri-tag-more'>+{agent.skills.length - 3}</span>
                )}
                {agent.dataProducts.length > 0 && (
                    <span className='navri-tag navri-tag-data'>
                        {agent.dataProducts.length} produto{agent.dataProducts.length > 1 ? 's' : ''} de dados
                    </span>
                )}
            </div>
            <div className='navri-card-footer'>
                <span className='navri-card-updated'>
                    Atualizado {formatRelativeDate(agent.updatedAt)}
                </span>
                <div className='navri-card-actions'>
                    <button className='navri-icon-btn' onClick={onEdit} title='Editar'>✎</button>
                    <button className='navri-icon-btn navri-icon-btn-danger' onClick={onDelete} title='Excluir'>×</button>
                </div>
            </div>
        </div>
    );
}

// ─── Agent Form Panel ────────────────────────────────────────────────────────

type FormTab = 'info' | 'skills' | 'data' | 'workflow' | 'review';
const TAB_DEFS: { id: FormTab; label: string }[] = [
    { id: 'info', label: 'Definição' },
    { id: 'skills', label: 'Capacidades' },
    { id: 'data', label: 'Dados' },
    { id: 'workflow', label: 'Fluxo SE/ENTÃO' },
    { id: 'review', label: 'Revisão' },
];

interface AgentFormPanelProps {
    initialAgent?: NavriAgentDefinition;
    catalog: NavriLocalCatalog;
    deploymentMode: DeploymentMode;
    onSave: (agent: NavriAgentDefinition) => void;
    onBack: () => void;
}

type FormData = Partial<NavriAgentDefinition>;

function AgentFormPanel({ initialAgent, catalog, deploymentMode, onSave, onBack }: AgentFormPanelProps): React.ReactElement {
    const [activeTab, setActiveTab] = React.useState<FormTab>('info');
    const [formData, setFormData] = React.useState<FormData>({
        name: initialAgent?.name ?? '',
        description: initialAgent?.description ?? '',
        objective: initialAgent?.objective ?? '',
        businessDomain: initialAgent?.businessDomain ?? '',
        templateId: initialAgent?.templateId,
        skills: initialAgent?.skills ?? [],
        mcps: initialAgent?.mcps ?? [],
        dataProducts: initialAgent?.dataProducts ?? [],
        workflow: initialAgent?.workflow ?? [],
        status: initialAgent?.status ?? 'draft',
        llmProvider: initialAgent?.llmProvider ?? 'mock',
    });

    const update = (patch: Partial<FormData>): void => {
        setFormData(d => ({ ...d, ...patch }));
    };

    const applyTemplate = (templateId: string): void => {
        const t = catalog.templates.find(tpl => tpl.id === templateId);
        if (!t) return;
        setFormData(d => ({
            ...d,
            templateId,
            businessDomain: t.domain || d.businessDomain,
            description: t.description || d.description,
            objective: t.objective || d.objective,
            skills: t.skills.length > 0 ? t.skills : d.skills,
            mcps: t.mcps.length > 0 ? t.mcps : d.mcps,
            dataProducts: t.dataProducts.length > 0 ? t.dataProducts : d.dataProducts,
            workflow: t.workflowExample ? [...t.workflowExample] : d.workflow,
        }));
    };

    const buildAgent = (targetStatus: AgentStatus): NavriAgentDefinition => ({
        id: initialAgent?.id ?? generateId(),
        name: formData.name ?? '',
        description: formData.description ?? '',
        objective: formData.objective ?? '',
        businessDomain: formData.businessDomain ?? '',
        templateId: formData.templateId,
        skills: formData.skills ?? [],
        mcps: formData.mcps ?? [],
        dataProducts: formData.dataProducts ?? [],
        workflow: formData.workflow ?? [],
        status: targetStatus,
        llmProvider: formData.llmProvider ?? 'mock',
        createdAt: initialAgent?.createdAt ?? new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    });

    return (
        <div className='navri-form-panel'>
            <div className='navri-form-topbar'>
                <button className='navri-back-btn' onClick={onBack}>
                    ‹ Meus Agentes
                </button>
                <h2 className='navri-form-title'>
                    {initialAgent ? 'Editar Agente' : 'Novo Agente'}
                </h2>
                <button
                    className='navri-btn navri-btn-primary'
                    onClick={() => onSave(buildAgent(formData.status ?? 'draft'))}
                >
                    Salvar
                </button>
            </div>

            <div className='navri-tab-nav'>
                {TAB_DEFS.map(tab => (
                    <button
                        key={tab.id}
                        className={`navri-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className='navri-tab-content'>
                {activeTab === 'info' && (
                    <InfoTab
                        formData={formData}
                        catalog={catalog}
                        onUpdate={update}
                        onApplyTemplate={applyTemplate}
                    />
                )}
                {activeTab === 'skills' && (
                    <SkillsTab formData={formData} catalog={catalog} onUpdate={update} />
                )}
                {activeTab === 'data' && (
                    <DataTab formData={formData} catalog={catalog} onUpdate={update} />
                )}
                {activeTab === 'workflow' && (
                    <WorkflowTab formData={formData} onUpdate={update} />
                )}
                {activeTab === 'review' && (
                    <ReviewTab
                        formData={formData}
                        catalog={catalog}
                        deploymentMode={deploymentMode}
                        onSaveAsDraft={() => onSave(buildAgent('draft'))}
                        onSubmitApproval={() => onSave(buildAgent('pending_approval'))}
                        onApproveLocally={() => onSave(buildAgent('approved'))}
                        onPublish={() => onSave(buildAgent('published'))}
                    />
                )}
            </div>
        </div>
    );
}

// ─── Tab: Definição ──────────────────────────────────────────────────────────

interface TabProps {
    formData: FormData;
    catalog: NavriLocalCatalog;
    onUpdate: (patch: Partial<FormData>) => void;
}

function InfoTab({ formData, catalog, onUpdate, onApplyTemplate }: TabProps & { onApplyTemplate: (id: string) => void }): React.ReactElement {
    return (
        <div className='navri-tab-pane'>
            <div className='navri-form-group'>
                <label className='navri-label'>Template (opcional)</label>
                <select
                    className='navri-form-select'
                    value={formData.templateId ?? ''}
                    onChange={e => { if (e.target.value) onApplyTemplate(e.target.value); }}
                >
                    <option value=''>Selecionar template...</option>
                    {catalog.templates.map(t => (
                        <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                </select>
                {formData.templateId && (
                    <div className='navri-hint'>
                        Template aplicado — campos preenchidos automaticamente. Você pode editá-los.
                    </div>
                )}
            </div>

            <div className='navri-form-group'>
                <label className='navri-label'>Nome do agente *</label>
                <input
                    className='navri-form-input'
                    type='text'
                    placeholder='Ex: Monitor de Propostas Vencidas'
                    value={formData.name ?? ''}
                    onChange={e => onUpdate({ name: e.target.value })}
                />
            </div>

            <div className='navri-form-group'>
                <label className='navri-label'>Descrição</label>
                <textarea
                    className='navri-form-textarea'
                    placeholder='Descreva o que este agente faz em linguagem de negócio...'
                    rows={3}
                    value={formData.description ?? ''}
                    onChange={e => onUpdate({ description: e.target.value })}
                />
            </div>

            <div className='navri-form-group'>
                <label className='navri-label'>Objetivo de negócio *</label>
                <textarea
                    className='navri-form-textarea'
                    placeholder='Qual problema este agente resolve? Qual resultado ele gera?'
                    rows={3}
                    value={formData.objective ?? ''}
                    onChange={e => onUpdate({ objective: e.target.value })}
                />
            </div>

            <div className='navri-form-group'>
                <label className='navri-label'>Domínio de negócio *</label>
                <div className='navri-domain-grid'>
                    {catalog.domains.map(domain => (
                        <div
                            key={domain.id}
                            className={`navri-domain-card ${formData.businessDomain === domain.id ? 'selected' : ''}`}
                            onClick={() => onUpdate({ businessDomain: domain.id })}
                        >
                            <span className='navri-domain-icon'>{domain.icon}</span>
                            <span className='navri-domain-name'>{domain.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// ─── Tab: Capacidades ────────────────────────────────────────────────────────

function SkillsTab({ formData, catalog, onUpdate }: TabProps): React.ReactElement {
    const selectedSkills = formData.skills ?? [];

    const toggleSkill = (id: string): void => {
        onUpdate({
            skills: selectedSkills.includes(id)
                ? selectedSkills.filter(s => s !== id)
                : [...selectedSkills, id]
        });
    };

    return (
        <div className='navri-tab-pane'>
            <div className='navri-tab-section-header'>
                Skills disponíveis
                <span className='navri-section-count'>{selectedSkills.length} selecionadas</span>
            </div>
            <div className='navri-skill-grid'>
                {catalog.skills.map(skill => {
                    const selected = selectedSkills.includes(skill.id);
                    return (
                        <div
                            key={skill.id}
                            className={`navri-skill-card ${selected ? 'selected' : ''}`}
                            onClick={() => toggleSkill(skill.id)}
                        >
                            <div className='navri-skill-card-top'>
                                <span className='navri-skill-name'>{skill.name}</span>
                                <span className={`navri-skill-type navri-skill-type-${skill.type}`}>{skill.type}</span>
                            </div>
                            <div className='navri-skill-desc'>{skill.description}</div>
                            {skill.mcpsRequired.length > 0 && (
                                <div className='navri-skill-mcps'>
                                    Requer: {skill.mcpsRequired.join(', ')}
                                </div>
                            )}
                            {selected && <div className='navri-skill-check'>✓</div>}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

// ─── Tab: Dados ──────────────────────────────────────────────────────────────

function DataTab({ formData, catalog, onUpdate }: TabProps): React.ReactElement {
    const selectedDPs = formData.dataProducts ?? [];
    const selectedMCPs = formData.mcps ?? [];

    const toggleDP = (id: string): void => {
        onUpdate({
            dataProducts: selectedDPs.includes(id)
                ? selectedDPs.filter(d => d !== id)
                : [...selectedDPs, id]
        });
    };

    const toggleMCP = (id: string): void => {
        onUpdate({
            mcps: selectedMCPs.includes(id)
                ? selectedMCPs.filter(m => m !== id)
                : [...selectedMCPs, id]
        });
    };

    return (
        <div className='navri-tab-pane'>
            <div className='navri-tab-section-header'>
                Produtos de Dados
                <span className='navri-section-count'>{selectedDPs.length} selecionados</span>
            </div>
            <div className='navri-data-list'>
                {catalog.dataProducts.map(dp => {
                    const selected = selectedDPs.includes(dp.id);
                    const domain = catalog.domains.find(d => d.id === dp.domain);
                    return (
                        <div
                            key={dp.id}
                            className={`navri-data-card ${selected ? 'selected' : ''}`}
                            onClick={() => toggleDP(dp.id)}
                        >
                            <div className='navri-data-card-header'>
                                <span className='navri-data-domain-icon'>{domain?.icon ?? '◈'}</span>
                                <span className='navri-data-name'>{dp.name}</span>
                                {selected && <span className='navri-check'>✓</span>}
                            </div>
                            <div className='navri-data-desc'>{dp.description}</div>
                            <div className='navri-data-meta'>
                                Owner: {dp.owner} · SLA: {dp.sla}
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className='navri-tab-section-header' style={{ marginTop: '16px' }}>
                MCP Servers (Conectores)
                <span className='navri-section-count'>{selectedMCPs.length} selecionados</span>
            </div>
            <div className='navri-mcp-list'>
                {catalog.mcps.map(mcp => {
                    const selected = selectedMCPs.includes(mcp.id);
                    return (
                        <div
                            key={mcp.id}
                            className={`navri-mcp-card ${selected ? 'selected' : ''}`}
                            onClick={() => toggleMCP(mcp.id)}
                        >
                            <div className='navri-mcp-card-header'>
                                <span className={`navri-mcp-status-dot navri-mcp-dot-${mcp.status}`} />
                                <span className='navri-mcp-name'>{mcp.name}</span>
                                <span className='navri-mcp-status-label'>{mcp.status}</span>
                                {selected && <span className='navri-check'>✓</span>}
                            </div>
                            <div className='navri-mcp-desc'>{mcp.description}</div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

// ─── Tab: Workflow SE/ENTÃO ──────────────────────────────────────────────────

function WorkflowTab({ formData, onUpdate }: { formData: FormData; onUpdate: (p: Partial<FormData>) => void }): React.ReactElement {
    const rules = formData.workflow ?? [];

    const addRule = (): void => {
        onUpdate({
            workflow: [
                ...rules,
                {
                    id: generateId(),
                    condition: { eventType: '', parameter: '' },
                    action: { skillId: '', label: '', parameters: {} },
                },
            ]
        });
    };

    const updateRule = (id: string, rule: WorkflowRule): void => {
        onUpdate({ workflow: rules.map(r => r.id === id ? rule : r) });
    };

    const removeRule = (id: string): void => {
        onUpdate({ workflow: rules.filter(r => r.id !== id) });
    };

    return (
        <div className='navri-tab-pane'>
            <div className='navri-workflow-header'>
                <div>
                    <div className='navri-tab-section-header' style={{ marginBottom: 2 }}>
                        Regras de Automação
                    </div>
                    <div className='navri-hint'>
                        Defina o que o agente deve fazer quando determinados eventos ocorrem.
                    </div>
                </div>
                <button className='navri-btn-outline' onClick={addRule}>
                    + Adicionar Regra
                </button>
            </div>

            {rules.length === 0 ? (
                <div className='navri-empty-workflow'>
                    <div className='navri-empty-workflow-icon'>⚡</div>
                    <div>Nenhuma regra definida ainda.</div>
                    <div className='navri-hint'>
                        Clique em &quot;+ Adicionar Regra&quot; para criar um fluxo SE/ENTÃO.
                    </div>
                    <button className='navri-btn-outline' style={{ marginTop: 12 }} onClick={addRule}>
                        + Adicionar primeira regra
                    </button>
                </div>
            ) : (
                <div className='navri-rules-list'>
                    {rules.map((rule, idx) => (
                        <WorkflowRuleCard
                            key={rule.id}
                            rule={rule}
                            ruleNumber={idx + 1}
                            onChange={(r) => updateRule(rule.id, r)}
                            onRemove={() => removeRule(rule.id)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

interface WorkflowRuleCardProps {
    rule: WorkflowRule;
    ruleNumber: number;
    onChange: (rule: WorkflowRule) => void;
    onRemove: () => void;
}

function WorkflowRuleCard({ rule, ruleNumber, onChange, onRemove }: WorkflowRuleCardProps): React.ReactElement {
    const selectedEvent: WorkflowEventDef | undefined = WORKFLOW_EVENTS.find(ev => ev.id === rule.condition.eventType);

    const updateConditionEvent = (eventType: string): void => {
        onChange({ ...rule, condition: { eventType, parameter: '' } });
    };

    const updateConditionParam = (parameter: string): void => {
        onChange({ ...rule, condition: { ...rule.condition, parameter } });
    };

    const updateAction = (skillId: string): void => {
        const actionDef = WORKFLOW_ACTIONS.find(a => a.skillId === skillId);
        onChange({
            ...rule,
            action: { skillId, label: actionDef?.label ?? skillId, parameters: {} }
        });
    };

    return (
        <div className='navri-rule-card'>
            <div className='navri-rule-header'>
                <span className='navri-rule-number'>Regra {ruleNumber}</span>
                <button className='navri-rule-remove' onClick={onRemove} title='Remover regra'>×</button>
            </div>

            <div className='navri-rule-row'>
                <span className='navri-rule-keyword'>SE</span>
                <select
                    className='navri-form-select navri-select-grow'
                    value={rule.condition.eventType}
                    onChange={e => updateConditionEvent(e.target.value)}
                >
                    <option value=''>Selecionar evento de negócio...</option>
                    {WORKFLOW_EVENTS.map(ev => (
                        <option key={ev.id} value={ev.id}>{ev.label}</option>
                    ))}
                </select>
                {selectedEvent?.hasParam && (
                    <>
                        <input
                            className='navri-form-input navri-input-short'
                            type='number'
                            min='1'
                            placeholder='N'
                            value={rule.condition.parameter ?? ''}
                            onChange={e => updateConditionParam(e.target.value)}
                        />
                        <span className='navri-rule-unit'>{selectedEvent.paramUnit}</span>
                    </>
                )}
            </div>

            <div className='navri-rule-row'>
                <span className='navri-rule-keyword'>ENTÃO</span>
                <select
                    className='navri-form-select navri-select-grow'
                    value={rule.action.skillId}
                    onChange={e => updateAction(e.target.value)}
                >
                    <option value=''>Selecionar ação...</option>
                    {WORKFLOW_ACTIONS.map(ac => (
                        <option key={ac.skillId} value={ac.skillId}>{ac.label}</option>
                    ))}
                </select>
            </div>
        </div>
    );
}

// ─── Tab: Revisão ────────────────────────────────────────────────────────────

interface ReviewTabProps {
    formData: FormData;
    catalog: NavriLocalCatalog;
    deploymentMode: DeploymentMode;
    onSaveAsDraft: () => void;
    onSubmitApproval: () => void;
    onApproveLocally: () => void;
    onPublish: () => void;
}

function ReviewTab({ formData, catalog, deploymentMode, onSaveAsDraft, onSubmitApproval, onApproveLocally, onPublish }: ReviewTabProps): React.ReactElement {
    const domain = catalog.domains.find(d => d.id === formData.businessDomain);
    const skills = (formData.skills ?? []).map(id => catalog.skills.find(s => s.id === id)?.name ?? id);
    const mcps = (formData.mcps ?? []).map(id => catalog.mcps.find(m => m.id === id)?.name ?? id);
    const dps = (formData.dataProducts ?? []).map(id => catalog.dataProducts.find(d => d.id === id)?.name ?? id);
    const rules = formData.workflow ?? [];
    const status = formData.status ?? 'draft';

    return (
        <div className='navri-tab-pane'>
            <div className='navri-review-header'>
                <span className={`navri-status-badge ${STATUS_CONFIG[status].cls}`}>
                    {STATUS_CONFIG[status].label}
                </span>
                {deploymentMode === 'local_only' && (
                    <span className='navri-local-badge'>Local Only</span>
                )}
            </div>

            <div className='navri-review-sections'>
                <ReviewRow label='Nome' value={formData.name || '—'} />
                <ReviewRow label='Domínio' value={domain ? `${domain.icon} ${domain.name}` : (formData.businessDomain || '—')} />
                <ReviewRow label='Objetivo' value={formData.objective || '—'} />
                <ReviewRow label='Provider LLM' value={formData.llmProvider ?? 'mock'} />
                <ReviewRow label='Skills' value={skills.length > 0 ? skills.join(', ') : 'Nenhuma'} />
                <ReviewRow label='MCPs' value={mcps.length > 0 ? mcps.join(', ') : 'Nenhum'} />
                <ReviewRow label='Produtos de Dados' value={dps.length > 0 ? dps.join(', ') : 'Nenhum'} />
                <ReviewRow label='Regras de Fluxo' value={`${rules.length} regra(s)`} />
            </div>

            <div className='navri-review-actions'>
                <button className='navri-btn' onClick={onSaveAsDraft}>
                    Salvar Rascunho
                </button>
                {(status === 'draft') && (
                    <button className='navri-btn navri-btn-primary' onClick={onSubmitApproval}>
                        Enviar para Aprovação
                    </button>
                )}
                {(status === 'pending_approval') && (
                    <button className='navri-btn navri-btn-primary' onClick={onApproveLocally}>
                        Aprovar Localmente
                    </button>
                )}
                {(status === 'approved') && (
                    <button className='navri-btn navri-btn-accent' onClick={onPublish}>
                        Publicar Agente
                    </button>
                )}
            </div>

            {deploymentMode === 'local_only' && (
                <div className='navri-review-note'>
                    Modo <strong>Local First</strong>: agente salvo localmente.
                    O Control Plane será sincronizado quando disponível.
                </div>
            )}
        </div>
    );
}

function ReviewRow({ label, value }: { label: string; value: string }): React.ReactElement {
    return (
        <div className='navri-review-row'>
            <span className='navri-review-label'>{label}</span>
            <span className='navri-review-value'>{value}</span>
        </div>
    );
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function formatRelativeDate(iso: string): string {
    const diff = Date.now() - new Date(iso).getTime();
    const days = Math.floor(diff / 86400000);
    if (days === 0) return 'hoje';
    if (days === 1) return 'ontem';
    if (days < 7) return `há ${days} dias`;
    return new Date(iso).toLocaleDateString('pt-BR');
}
