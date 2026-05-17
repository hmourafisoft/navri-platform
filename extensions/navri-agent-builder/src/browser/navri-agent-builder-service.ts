import { injectable } from '@theia/core/shared/inversify';
import {
    NavriAgentDefinition,
    NavriLocalCatalog,
    NavriMCPCatalogItem,
    DeploymentMode,
} from '../common/navri-agent-builder-types';
import {
    INavriControlPlaneClient,
    LocalNavriControlPlaneClient,
} from '../common/navri-control-plane';
import { LOCAL_CATALOG } from './navri-local-catalog';

const AGENTS_STORAGE_KEY = 'navri:agent-definitions:v1';
const DEPLOYMENT_MODE: DeploymentMode = 'local_only';
const API_BASE = 'http://localhost:5000';
const TIMEOUT_MS = 4000;

@injectable()
export class NavriAgentBuilderService {

    private controlPlaneClient: INavriControlPlaneClient;
    // Catálogo mutável — começa com dados locais, pode ser enriquecido pela API
    private _catalog: NavriLocalCatalog = { ...LOCAL_CATALOG, mcps: [...LOCAL_CATALOG.mcps] };

    constructor() {
        this.controlPlaneClient = new LocalNavriControlPlaneClient(LOCAL_CATALOG);
    }

    getDeploymentMode(): DeploymentMode {
        return DEPLOYMENT_MODE;
    }

    getCatalog(): NavriLocalCatalog {
        return this._catalog;
    }

    getControlPlaneClient(): INavriControlPlaneClient {
        return this.controlPlaneClient;
    }

    // Agentes vindos do backend (não persistidos no localStorage)
    private _backendAgents: NavriAgentDefinition[] = [];

    getBackendAgents(): NavriAgentDefinition[] {
        return this._backendAgents;
    }

    /**
     * Busca agentes ativos do backend e armazena em _backendAgents.
     * Chamado pelo widget no init — falha silenciosa.
     */
    async refreshAgentesFromApi(): Promise<void> {
        try {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
            const res = await fetch(`${API_BASE}/api/agentes/ativos`, { signal: controller.signal });
            clearTimeout(timer);

            if (!res.ok) return;

            const data = await res.json();
            const agentes: any[] = data.entidade ?? data.Entidade ?? [];
            if (!Array.isArray(agentes) || agentes.length === 0) return;

            this._backendAgents = agentes.map(a => {
                const codAge        = a.codAge        ?? a.CodAge        ?? '';
                const nomAge        = a.nomAge        ?? a.NomAge        ?? '';
                const desAge        = a.desAge        ?? a.DesAge        ?? '';
                const txtDominioAge = a.txtDominioAge ?? a.TxtDominioAge ?? 'propostas';
                const txtSkillsAge  = a.txtSkillsAge  ?? a.TxtSkillsAge  ?? '';
                const txtMcpsAge    = a.txtMcpsAge    ?? a.TxtMcpsAge    ?? '';
                const codModeloAge  = a.codModeloAge  ?? a.CodModeloAge  ?? 'mock';
                const dthInclusao   = a.dthInclusaoAge ?? a.DthInclusaoAge ?? new Date().toISOString();
                const dthAlteracao  = a.dthAlteracaoAge ?? a.DthAlteracaoAge ?? dthInclusao;

                return {
                    id:             codAge,
                    name:           nomAge,
                    description:    desAge,
                    objective:      '',
                    businessDomain: txtDominioAge,
                    templateId:     undefined,
                    skills:         txtSkillsAge ? txtSkillsAge.split(',').map((s: string) => s.trim()).filter(Boolean) : [],
                    mcps:           txtMcpsAge   ? txtMcpsAge.split(',').map((s: string) => s.trim()).filter(Boolean)   : [],
                    dataProducts:   [],
                    workflow:       [],
                    status:         'published' as const,
                    llmProvider:    codModeloAge,
                    createdAt:      dthInclusao,
                    updatedAt:      dthAlteracao,
                } as NavriAgentDefinition;
            });
        } catch {
            // Falha silenciosa
        }
    }

    /**
     * Busca MCPs ativos do backend e faz merge no catálogo local.
     * MCPs do backend sobrescrevem entradas locais com o mesmo id (codMcp).
     * Chamado pelo widget no componentDidMount — falha silenciosa.
     */
    async refreshMcpsFromApi(): Promise<void> {
        try {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
            const res = await fetch(`${API_BASE}/api/mcps/ativos`, { signal: controller.signal });
            clearTimeout(timer);

            if (!res.ok) return;

            const data = await res.json();
            const mcps: any[] = data.entidade ?? data.Entidade ?? [];
            if (!Array.isArray(mcps) || mcps.length === 0) return;

            const apiMcps: NavriMCPCatalogItem[] = mcps.map(m => ({
                id:           m.codMcp        ?? m.CodMcp        ?? String(m.idMcp ?? m.IdMcp ?? ''),
                name:         m.nomMcp        ?? m.NomMcp        ?? '',
                description:  m.desMcp        ?? m.DesMcp        ?? '',
                endpoint:     m.txtArgsMcp    ?? m.TxtArgsMcp    ?? m.txtCommandMcp ?? m.TxtCommandMcp ?? '',
                status:       (m.staMcp ?? m.StaMcp) === 'A' ? 'connected' : 'disconnected',
                capabilities: this._parseCapabilities(m.txtCapabilitiesMcp ?? m.TxtCapabilitiesMcp),
            }));

            // Merge: API sobrescreve locais com mesmo id; novos são adicionados ao final
            const localById = new Map(this._catalog.mcps.map(m => [m.id, m]));
            for (const apiMcp of apiMcps) {
                localById.set(apiMcp.id, apiMcp);
            }
            this._catalog = { ...this._catalog, mcps: Array.from(localById.values()) };

        } catch {
            // Falha silenciosa — catálogo local permanece ativo
        }
    }

    private _parseCapabilities(raw: string | null | undefined): string[] {
        if (!raw) return [];
        return raw.split(',').map((s: string) => s.trim()).filter(Boolean);
    }

    // ─── Agent Persistence ───────────────────────────────────────────────────

    loadAgents(): NavriAgentDefinition[] {
        try {
            const raw = localStorage.getItem(AGENTS_STORAGE_KEY);
            return raw ? (JSON.parse(raw) as NavriAgentDefinition[]) : this.defaultAgents();
        } catch {
            return this.defaultAgents();
        }
    }

    saveAgents(agents: NavriAgentDefinition[]): void {
        try {
            localStorage.setItem(AGENTS_STORAGE_KEY, JSON.stringify(agents));
        } catch {
            // localStorage might be unavailable in some contexts — fail silently
        }
    }

    // ─── API Sync (Phase 2) ──────────────────────────────────────────────────

    async pushAgentToBackend(_agent: NavriAgentDefinition): Promise<void> {
        if (DEPLOYMENT_MODE === 'local_only') return;
        // TODO: POST http://localhost:5000/api/agentes
    }

    async submitForApproval(_agentId: string): Promise<void> {
        if (DEPLOYMENT_MODE === 'local_only') {
            // In local mode, approval is simulated — mark as pending locally.
        }
        // TODO: POST http://localhost:5000/api/agentes/:id/submit-approval
    }

    // ─── Default agents (first run) ──────────────────────────────────────────

    private defaultAgents(): NavriAgentDefinition[] {
        return [
            {
                id: 'demo-agent-001',
                name: 'Monitor de Propostas',
                description: 'Monitora propostas emitidas e não pagas, gerando alertas automáticos.',
                objective: 'Garantir follow-up de propostas pendentes em até 5 dias úteis.',
                businessDomain: 'propostas',
                templateId: 'template_proposal_monitor',
                skills: ['search_data_assets', 'create_sentinel_alert', 'send_email_notification'],
                mcps: ['sql_server_mcp', 'sentinel_mcp'],
                dataProducts: ['dp_proposta'],
                workflow: [
                    {
                        id: 'rule-demo-01',
                        condition: { eventType: 'proposal.not_paid', parameter: '5' },
                        action: { skillId: 'create_sentinel_alert', label: 'Criar alerta', parameters: { severity: 'medium' } },
                    },
                ],
                status: 'published',
                llmProvider: 'mock',
                createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
                updatedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
            },
            {
                id: 'demo-agent-002',
                name: 'Configurador de Alertas Sentinela',
                description: 'Explora o DWH SQL Server, cria views de monitoramento e registra regras de alerta no Sentinela com aprovação explícita.',
                objective: 'Permitir que engenheiros de dados configurem alertas de negócio no Sentinela através de linguagem natural.',
                businessDomain: 'propostas',
                templateId: 'template_sentinela_alert',
                skills: ['search_data_assets', 'generate_sql_view', 'validate_sql', 'create_sentinel_alert', 'send_email_notification'],
                mcps: ['sentinela_sqlserver_mcp'],
                dataProducts: [],
                workflow: [
                    { id: 'rule-s-01', condition: { eventType: 'data.discovered', parameter: 'keyword' }, action: { skillId: 'search_data_assets', label: 'Descobrir dados no DWH', parameters: { database: 'DMDB49' } } },
                    { id: 'rule-s-02', condition: { eventType: 'view.approved', parameter: 'sql' }, action: { skillId: 'generate_sql_view', label: 'Criar view no DMDB49', parameters: { database: 'DMDB49' } } },
                    { id: 'rule-s-03', condition: { eventType: 'rule.approved', parameter: 'insert_sql' }, action: { skillId: 'create_sentinel_alert', label: 'Registrar regra no Sentinela', parameters: { database: 'SENTINELA' } } },
                ],
                status: 'published',
                llmProvider: 'azure-claude-sonnet-4-6',
                createdAt: new Date(Date.now() - 1 * 86400000).toISOString(),
                updatedAt: new Date(Date.now()).toISOString(),
            },
        ];
    }
}
