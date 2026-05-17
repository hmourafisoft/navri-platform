import { injectable } from '@theia/core/shared/inversify';
import {
    NavriAgent, NavriSkill, NavriMCP,
    LicenseStatus, HeartbeatResult, DiscoveryResult
} from '../common/navri-types';

const API_BASE = 'http://localhost:5080/api';
const TIMEOUT_MS = 3000;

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
            const response = await fetch(`${API_BASE}/health`, { signal: controller.signal });
            clearTimeout(timer);
            this._apiOnline = response.ok;
        } catch {
            this._apiOnline = false;
        }
        return this._apiOnline;
    }

    async getLicenseStatus(): Promise<LicenseStatus> {
        if (!this._apiOnline) return this.mockLicense();
        try {
            const res = await fetch(`${API_BASE}/license/validate`, { method: 'POST' });
            return res.json() as Promise<LicenseStatus>;
        } catch {
            return this.mockLicense();
        }
    }

    async validateLicense(): Promise<LicenseStatus> {
        try {
            const res = await fetch(`${API_BASE}/license/validate`, { method: 'POST' });
            this._apiOnline = true;
            return res.json() as Promise<LicenseStatus>;
        } catch {
            this._apiOnline = false;
            return this.mockLicense();
        }
    }

    async sendHeartbeat(): Promise<HeartbeatResult> {
        if (!this._apiOnline) return this.mockHeartbeat();
        try {
            const res = await fetch(`${API_BASE}/heartbeat`, { method: 'POST' });
            return res.json() as Promise<HeartbeatResult>;
        } catch {
            return this.mockHeartbeat();
        }
    }

    async getAgents(): Promise<NavriAgent[]> {
        if (!this._apiOnline) return this.mockAgents();
        try {
            const res = await fetch(`${API_BASE}/agents`);
            return res.json() as Promise<NavriAgent[]>;
        } catch {
            return this.mockAgents();
        }
    }

    async getSkills(): Promise<NavriSkill[]> {
        if (!this._apiOnline) return this.mockSkills();
        try {
            const res = await fetch(`${API_BASE}/skills`);
            return res.json() as Promise<NavriSkill[]>;
        } catch {
            return this.mockSkills();
        }
    }

    async getMCPs(): Promise<NavriMCP[]> {
        if (!this._apiOnline) return this.mockMCPs();
        try {
            const res = await fetch(`${API_BASE}/mcps`);
            return res.json() as Promise<NavriMCP[]>;
        } catch {
            return this.mockMCPs();
        }
    }

    async runDataDiscovery(): Promise<DiscoveryResult> {
        if (!this._apiOnline) return this.mockDiscovery();
        try {
            const res = await fetch(`${API_BASE}/data-discovery/search`, { method: 'POST' });
            return res.json() as Promise<DiscoveryResult>;
        } catch {
            return this.mockDiscovery();
        }
    }

    // ─── Mock data (API offline) ────────────────────────────────────────────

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
