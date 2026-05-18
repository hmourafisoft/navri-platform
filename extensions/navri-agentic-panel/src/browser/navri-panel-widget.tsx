import * as React from 'react';
import { injectable, inject, postConstruct } from '@theia/core/shared/inversify';
import { ReactWidget } from '@theia/core/lib/browser/widgets/react-widget';
import { NavriApiService } from './navri-api-service';
import { NavriAgent, NavriSkill, NavriMCP, LicenseStatus } from '../common/navri-types';

@injectable()
export class NavriPanelWidget extends ReactWidget {

    static readonly ID = 'navri-agentic-panel';
    static readonly LABEL = 'Navri Agents';

    @inject(NavriApiService)
    protected readonly api: NavriApiService;

    protected agents: NavriAgent[] = [];
    protected skills: NavriSkill[] = [];
    protected mcps: NavriMCP[] = [];
    protected license: LicenseStatus | undefined;
    protected loading = true;
    protected statusMessage = '';
    protected statusKind: 'info' | 'success' | 'error' = 'info';
    protected selectedMcp: NavriMCP | undefined;

    @postConstruct()
    protected navriInit(): void {
        this.id = NavriPanelWidget.ID;
        this.title.label = NavriPanelWidget.LABEL;
        this.title.caption = 'Navri Agentic Workspace';
        this.title.closable = true;
        this.title.iconClass = 'navri-panel-icon';
        this.addClass('navri-panel-container');
        this.update();
        this.loadData();
    }

    protected async loadData(): Promise<void> {
        this.loading = true;
        this.update();

        const online = await this.api.checkHealth();
        const [agents, skills, mcps, license] = await Promise.all([
            this.api.getAgents(),
            this.api.getSkills(),
            this.api.getMCPs(),
            this.api.getLicenseStatus()
        ]);

        this.agents = agents;
        this.skills = skills;
        this.mcps = mcps;
        this.license = license;
        this.loading = false;

        if (!online) {
            this.statusMessage = 'API offline – exibindo dados mock locais';
            this.statusKind = 'info';
        }
        this.update();
    }

    protected async handleValidateLicense(): Promise<void> {
        this.statusMessage = 'Validando licença...';
        this.statusKind = 'info';
        this.update();
        const result = await this.api.validateLicense();
        this.license = result;
        this.statusMessage = result.valid
            ? `Licença válida: ${result.message}`
            : `Licença inválida: ${result.message}`;
        this.statusKind = result.valid ? 'success' : 'error';
        this.update();
    }

    protected async handleSendHeartbeat(): Promise<void> {
        this.statusMessage = 'Enviando heartbeat...';
        this.statusKind = 'info';
        this.update();
        const result = await this.api.sendHeartbeat();
        this.statusMessage = result.message;
        this.statusKind = result.accepted ? 'success' : 'info';
        this.update();
    }

    protected async handleRunDiscovery(): Promise<void> {
        this.statusMessage = 'Executando discovery de dados...';
        this.statusKind = 'info';
        this.update();
        const result = await this.api.runDataDiscovery();
        this.statusMessage = result.datasets > 0
            ? `Discovery concluído: ${result.datasets} datasets, ${result.tables} tabelas`
            : result.message;
        this.statusKind = result.datasets > 0 ? 'success' : 'info';
        this.update();
    }

    protected render(): React.ReactNode {
        return (
            <div className='navri-panel'>
                <NavriHeader />
                {this.renderLicenseBadge()}
                {this.statusMessage && (
                    <div className={`navri-status navri-status-${this.statusKind}`}>
                        {this.statusMessage}
                    </div>
                )}
                {this.loading ? (
                    <div className='navri-loading'>
                        <span className='navri-spinner' />
                        Carregando dados...
                    </div>
                ) : (
                    <div className='navri-sections'>
                        <NavriSection
                            title='Agentes'
                            count={this.agents.length}
                            items={this.agents.map(a => ({
                                name: a.name,
                                badge: a.status,
                                badgeKind: a.status === 'active' ? 'success' : a.status === 'error' ? 'error' : 'neutral'
                            }))}
                        />
                        <NavriSection
                            title='Skills'
                            count={this.skills.length}
                            items={this.skills.map(s => ({
                                name: s.name,
                                badge: s.type,
                                badgeKind: 'neutral'
                            }))}
                        />
                        <NavriMcpSection
                            mcps={this.mcps}
                            selectedMcp={this.selectedMcp}
                            onSelect={mcp => {
                                this.selectedMcp = this.selectedMcp?.id === mcp.id ? undefined : mcp;
                                this.update();
                            }}
                        />
                    </div>
                )}
                <div className='navri-actions'>
                    <button
                        className='navri-btn navri-btn-primary'
                        onClick={() => this.handleValidateLicense()}
                    >
                        Validar Licença
                    </button>
                    <button
                        className='navri-btn'
                        onClick={() => this.handleSendHeartbeat()}
                    >
                        Enviar Heartbeat
                    </button>
                    <button
                        className='navri-btn navri-btn-accent'
                        onClick={() => this.handleRunDiscovery()}
                    >
                        Executar Discovery
                    </button>
                </div>
                <div className='navri-footer'>
                    <span className={`navri-api-dot navri-api-dot-${this.api.apiOnline ? 'online' : 'offline'}`} />
                    {this.api.apiOnline ? 'API conectada' : 'API offline'} · localhost:5080
                </div>
            </div>
        );
    }

    protected renderLicenseBadge(): React.ReactNode {
        if (!this.license) return null;
        return (
            <div className={`navri-license-badge navri-license-${this.license.valid ? 'valid' : 'invalid'}`}>
                <span className='navri-license-icon'>{this.license.valid ? '✓' : '✗'}</span>
                <span className='navri-license-type'>{this.license.type.toUpperCase()}</span>
                {this.license.expiresAt && (
                    <span className='navri-license-expiry'>até {this.license.expiresAt}</span>
                )}
            </div>
        );
    }
}

// ─── Presentational Components ─────────────────────────────────────────────

function NavriHeader(): React.ReactElement {
    return (
        <div className='navri-header'>
            <div className='navri-logo-mark'>◈</div>
            <div className='navri-logo-text'>
                <span className='navri-logo-name'>Navri</span>
                <span className='navri-logo-tagline'>Agentic Workspace</span>
            </div>
        </div>
    );
}

interface SectionItem {
    name: string;
    badge: string;
    badgeKind: 'success' | 'error' | 'neutral';
}

interface NavriSectionProps {
    title: string;
    count: number;
    items: SectionItem[];
}

function NavriSection({ title, count, items }: NavriSectionProps): React.ReactElement {
    const [collapsed, setCollapsed] = React.useState(false);

    return (
        <div className='navri-section'>
            <button
                className='navri-section-header'
                onClick={() => setCollapsed(!collapsed)}
            >
                <span className='navri-section-chevron'>{collapsed ? '▶' : '▼'}</span>
                <span className='navri-section-title'>{title}</span>
                <span className='navri-section-count'>{count}</span>
            </button>
            {!collapsed && (
                <ul className='navri-list'>
                    {items.map((item, i) => (
                        <li key={i} className='navri-list-item'>
                            <span className='navri-item-name'>{item.name}</span>
                            <span className={`navri-item-badge navri-badge-${item.badgeKind}`}>
                                {item.badge}
                            </span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

// ─── MCP Section com detalhes clicáveis ────────────────────────────────────

interface NavriMcpSectionProps {
    mcps: NavriMCP[];
    selectedMcp: NavriMCP | undefined;
    onSelect: (mcp: NavriMCP) => void;
}

function NavriMcpSection({ mcps, selectedMcp, onSelect }: NavriMcpSectionProps): React.ReactElement {
    const [collapsed, setCollapsed] = React.useState(false);

    return (
        <div className='navri-section'>
            <button className='navri-section-header' onClick={() => setCollapsed(!collapsed)}>
                <span className='navri-section-chevron'>{collapsed ? '▶' : '▼'}</span>
                <span className='navri-section-title'>MCPs</span>
                <span className='navri-section-count'>{mcps.length}</span>
            </button>
            {!collapsed && (
                <ul className='navri-list'>
                    {mcps.map(mcp => (
                        <li key={mcp.id}>
                            <div
                                className={`navri-list-item navri-mcp-row ${selectedMcp?.id === mcp.id ? 'navri-mcp-row-selected' : ''}`}
                                onClick={() => onSelect(mcp)}
                                title='Clique para ver detalhes'
                            >
                                <span className='navri-item-name'>{mcp.name}</span>
                                <span className={`navri-item-badge navri-badge-${mcp.status === 'connected' ? 'success' : 'error'}`}>
                                    {mcp.status}
                                </span>
                                <span className='navri-mcp-chevron'>{selectedMcp?.id === mcp.id ? '▲' : '▼'}</span>
                            </div>
                            {selectedMcp?.id === mcp.id && (
                                <McpDetailPanel mcp={mcp} />
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

function McpDetailPanel({ mcp }: { mcp: NavriMCP }): React.ReactElement {
    return (
        <div className='navri-mcp-detail'>
            {mcp.description && (
                <div className='navri-mcp-detail-row'>
                    <span className='navri-mcp-detail-label'>Descrição</span>
                    <span className='navri-mcp-detail-value'>{mcp.description}</span>
                </div>
            )}
            {mcp.version && (
                <div className='navri-mcp-detail-row'>
                    <span className='navri-mcp-detail-label'>Versão</span>
                    <span className='navri-mcp-detail-value'>{mcp.version}</span>
                </div>
            )}
            {mcp.command && (
                <div className='navri-mcp-detail-row'>
                    <span className='navri-mcp-detail-label'>Comando</span>
                    <span className='navri-mcp-detail-value navri-mcp-detail-code'>{mcp.command}</span>
                </div>
            )}
            {mcp.endpoint && (
                <div className='navri-mcp-detail-row'>
                    <span className='navri-mcp-detail-label'>Args</span>
                    <span className='navri-mcp-detail-value navri-mcp-detail-code'>{mcp.endpoint}</span>
                </div>
            )}
            <div className='navri-mcp-detail-row'>
                <span className='navri-mcp-detail-label'>Protocolo</span>
                <span className='navri-mcp-detail-value'>{mcp.protocol}</span>
            </div>
            {mcp.capabilities && mcp.capabilities.length > 0 && (
                <div className='navri-mcp-detail-row navri-mcp-detail-caps'>
                    <span className='navri-mcp-detail-label'>Capacidades</span>
                    <div className='navri-mcp-caps-list'>
                        {mcp.capabilities.map((cap, i) => (
                            <span key={i} className='navri-mcp-cap-tag'>{cap}</span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
