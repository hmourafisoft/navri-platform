import { injectable } from '@theia/core/shared/inversify';
import {
    NavriAgentDefinition,
    NavriLocalCatalog,
    DeploymentMode,
} from '../common/navri-agent-builder-types';
import {
    INavriControlPlaneClient,
    LocalNavriControlPlaneClient,
} from '../common/navri-control-plane';
import { LOCAL_CATALOG } from './navri-local-catalog';

const AGENTS_STORAGE_KEY = 'navri:agent-definitions:v1';
const DEPLOYMENT_MODE: DeploymentMode = 'local_only';

@injectable()
export class NavriAgentBuilderService {

    private controlPlaneClient: INavriControlPlaneClient;

    constructor() {
        // MVP: always use local client.
        // Phase 2: instantiate HttpNavriControlPlaneClient when mode = control_plane_enabled.
        this.controlPlaneClient = new LocalNavriControlPlaneClient(LOCAL_CATALOG);
    }

    getDeploymentMode(): DeploymentMode {
        return DEPLOYMENT_MODE;
    }

    getCatalog(): NavriLocalCatalog {
        return LOCAL_CATALOG;
    }

    getControlPlaneClient(): INavriControlPlaneClient {
        return this.controlPlaneClient;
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
    // When deploymentMode = control_plane_enabled, these will push to the backend.

    async pushAgentToBackend(_agent: NavriAgentDefinition): Promise<void> {
        if (DEPLOYMENT_MODE === 'local_only') return;
        // TODO: POST http://localhost:5080/api/agents
    }

    async submitForApproval(_agentId: string): Promise<void> {
        if (DEPLOYMENT_MODE === 'local_only') {
            // In local mode, approval is simulated — mark as pending locally.
        }
        // TODO: POST http://localhost:5080/api/agents/:id/submit-approval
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
