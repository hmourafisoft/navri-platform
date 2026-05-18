import { injectable } from '@theia/core/shared/inversify';
import {
    NavriAgent, NavriSkill, NavriMCP,
    LicenseStatus, HeartbeatResult, DiscoveryResult
} from '../common/navri-types';

const API_BASE = 'http://localhost:5000';
const TIMEOUT_MS = 4000;

@injectable()
export class NavriApiService {

    private _apiOnline = false;

    get apiOnline(): boolean {
        return this._apiOnline;
    }

    async checkHealth(): Promise<boolean> {
        try {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
            // Usa /api/mcps/ativos como proxy de health — não há endpoint /health dedicado
            const response = await fetch(`${API_BASE}/api/mcps/ativos`, { signal: controller.signal });
            clearTimeout(timer);
            this._apiOnline = response.ok;
        } catch {
            this._apiOnline = false;
        }
        return this._apiOnline;
    }

    async getLicenseStatus(): Promise<LicenseStatus> {
        return this.mockLicense();
    }

    async validateLicense(): Promise<LicenseStatus> {
        return this.mockLicense();
    }

    async sendHeartbeat(): Promise<HeartbeatResult> {
        return this.mockHeartbeat();
    }

    async getAgents(): Promise<NavriAgent[]> {
        try {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
            const res = await fetch(`${API_BASE}/api/agentes/ativos`, { signal: controller.signal });
            clearTimeout(timer);

            if (!res.ok) return this.mockAgents();

            const data = await res.json();
            this._apiOnline = true;

            const agentes: any[] = data.entidade ?? data.Entidade ?? [];
            if (!Array.isArray(agentes) || agentes.length === 0) return this.mockAgents();

            return agentes.map(a => ({
                id:          String(a.idAge   ?? a.IdAge   ?? ''),
                name:        a.nomAge  ?? a.NomAge  ?? '',
                description: a.desAge  ?? a.DesAge  ?? '',
                status:      (a.staAge ?? a.StaAge) === 'A' ? 'active' : 'idle',
                skills:      [],
            }));
        } catch {
            this._apiOnline = false;
            return this.mockAgents();
        }
    }

    async getSkills(): Promise<NavriSkill[]> {
        // Skills ainda não têm endpoint próprio no backend — retorna catálogo local
        return this.mockSkills();
    }

    async getMCPs(): Promise<NavriMCP[]> {
        try {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
            const res = await fetch(`${API_BASE}/api/mcps/ativos`, { signal: controller.signal });
            clearTimeout(timer);

            if (!res.ok) return this.mockMCPs();

            const data = await res.json();
            this._apiOnline = true;

            const mcps: any[] = data.entidade ?? data.Entidade ?? [];
            if (!Array.isArray(mcps) || mcps.length === 0) return this.mockMCPs();

            return mcps.map(m => {
                const caps = m.txtCapabilitiesMcp ?? m.TxtCapabilitiesMcp ?? '';
                return {
                    id:           String(m.idMcp ?? m.IdMcp ?? ''),
                    name:         m.nomMcp         ?? m.NomMcp         ?? '',
                    description:  m.desMcp         ?? m.DesMcp         ?? '',
                    endpoint:     m.txtArgsMcp     ?? m.TxtArgsMcp     ?? '',
                    command:      m.txtCommandMcp  ?? m.TxtCommandMcp  ?? '',
                    status:       (m.staMcp ?? m.StaMcp) === 'A' ? 'connected' : 'disconnected',
                    protocol:     'MCP 1.0',
                    version:      m.nomVersaoMcp   ?? m.NomVersaoMcp   ?? '',
                    capabilities: caps ? caps.split(',').map((s: string) => s.trim()).filter(Boolean) : [],
                };
            });
        } catch {
            this._apiOnline = false;
            return this.mockMCPs();
        }
    }

    async runDataDiscovery(): Promise<DiscoveryResult> {
        return this.mockDiscovery();
    }

    // ─── Fallback mock (API offline) ───────────────────────────────────────────

    private mockLicense(): LicenseStatus {
        return {
            valid: true,
            type: 'development',
            message: 'Modo desenvolvimento – API offline',
            seats: 1
        };
    }

    private mockHeartbeat(): HeartbeatResult {
        return {
            accepted: false,
            nextHeartbeatIn: 0,
            message: 'API offline – heartbeat simulado localmente'
        };
    }

    private mockAgents(): NavriAgent[] {
        return [
            {
                id: 'agent-001',
                name: 'Data Discovery Agent',
                description: 'Cataloga e perfilha fontes de dados automaticamente',
                status: 'active',
                skills: ['schema-analyzer', 'data-profiler']
            },
            {
                id: 'agent-002',
                name: 'SQL Query Agent',
                description: 'Gera e otimiza queries SQL em linguagem natural',
                status: 'idle',
                skills: ['query-builder', 'query-optimizer']
            },
            {
                id: 'agent-003',
                name: 'Documentation Agent',
                description: 'Gera documentação técnica a partir de schemas e código',
                status: 'idle',
                skills: ['report-generator']
            },
            {
                id: 'agent-004',
                name: 'Sentinela Agent',
                description: 'Explora o DWH SQL Server, cria views de monitoramento e configura regras de alerta no Sentinela',
                status: 'active',
                skills: ['generate_sql_view', 'create_sentinel_alert', 'search_data_assets']
            }
        ];
    }

    private mockSkills(): NavriSkill[] {
        return [
            { id: 'sk-001', name: 'Query Builder', description: 'Constrói queries SQL otimizadas', type: 'query' },
            { id: 'sk-002', name: 'Schema Analyzer', description: 'Analisa estrutura de schemas de banco de dados', type: 'analysis' },
            { id: 'sk-003', name: 'Data Profiler', description: 'Gera perfil estatístico de datasets', type: 'analysis' },
            { id: 'sk-004', name: 'Report Generator', description: 'Gera relatórios em Markdown e PDF', type: 'report' },
            { id: 'sk-005', name: 'Data Discovery', description: 'Descobre e cataloga fontes de dados', type: 'discovery' }
        ];
    }

    private mockMCPs(): NavriMCP[] {
        return [
            { id: 'mcp-001', name: 'PostgreSQL MCP', endpoint: 'mcp://localhost:3010', status: 'connected', protocol: 'MCP 1.0' },
            { id: 'mcp-002', name: 'Databricks MCP', endpoint: 'mcp://localhost:3011', status: 'disconnected', protocol: 'MCP 1.0' },
            { id: 'mcp-003', name: 'Filesystem MCP', endpoint: 'mcp://localhost:3012', status: 'connected', protocol: 'MCP 1.0' },
            { id: 'mcp-004', name: 'Sentinela SQL Server MCP', endpoint: 'SQL14\\dmcvp', status: 'connected', protocol: 'MCP 1.0' },
            { id: 'mcp-005', name: 'CVP Data Discovery MCP', endpoint: '22 servidores CVP', status: 'connected', protocol: 'MCP 1.0' }
        ];
    }

    private mockDiscovery(): DiscoveryResult {
        return {
            datasets: 0,
            tables: 0,
            columns: 0,
            message: 'API offline – execute o Navri Core API para discovery real'
        };
    }
}
