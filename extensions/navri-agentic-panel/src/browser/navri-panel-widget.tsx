import * as React from 'react';
import { injectable, inject, postConstruct } from '@theia/core/shared/inversify';
import { ReactWidget, ApplicationShell, BaseWidget } from '@theia/core/lib/browser';
import { CommandService } from '@theia/core/lib/common/command';
import { NavriApiService } from './navri-api-service';
import { NavriAgent, NavriSkill, NavriMCP, LicenseStatus } from '../common/navri-types';

@injectable()
export class NavriPanelWidget extends ReactWidget {

    static readonly ID = 'navri-agentic-panel';
    static readonly LABEL = 'Navri Agents';

    @inject(NavriApiService)
    protected readonly api: NavriApiService;

    @inject(ApplicationShell)
    protected readonly shell: ApplicationShell;

    @inject(CommandService)
    protected readonly commandService: CommandService;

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
        window.addEventListener('navri-artifact', (e: Event) => {
            this.openArtifact((e as CustomEvent).detail);
        });
    }

    protected openArtifact(detail: { id?: string; type?: string; payload?: unknown; title?: string }): void {
        const id = NavriArtifactWidget.ID_PREFIX + (detail.id || Date.now());
        const existing = this.shell.getWidgetById(id);
        if (existing) { this.shell.activateWidget(id); return; }
        const w = new NavriArtifactWidget(id, detail.payload || detail);
        this.shell.addWidget(w, { area: 'main' });
        this.shell.activateWidget(id);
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

    protected handleViewTraces(): void {
        let log: any[] = [];
        try { log = JSON.parse(localStorage.getItem('navri_trace_log') || '[]'); } catch (e) {}
        if (log.length === 0) {
            alert('Nenhum trace registrado ainda. Faça perguntas aos agentes primeiro.');
            return;
        }
        const rows = [...log].reverse().map(e => {
            const tools = (e.tools || []).map((t: any) =>
                `<tr><td>${t.tool}</td><td><pre>${(t.args || '').replace(/</g, '&lt;').substring(0, 200)}</pre></td><td><pre>${(t.result || '').replace(/</g, '&lt;').substring(0, 400)}</pre></td></tr>`
            ).join('');
            const toolTable = tools ? `<table class="tool-table"><thead><tr><th>Tool</th><th>Args</th><th>Result</th></tr></thead><tbody>${tools}</tbody></table>` : '<em>nenhuma tool chamada</em>';
            return `<div class="entry">
                <div class="entry-header">
                    <span class="ts">${e.ts}</span>
                    <span class="agent">${e.agent}</span>
                    <span class="tokens">↑${e.tokens_in || 0} ↓${e.tokens_out || 0} tokens</span>
                </div>
                <div class="question">❓ ${(e.question || '').replace(/</g, '&lt;')}</div>
                <div class="tools-section"><strong>Tools chamadas:</strong>${toolTable}</div>
                <div class="response"><strong>Resposta:</strong><pre>${(e.response || '').replace(/</g, '&lt;')}</pre></div>
            </div>`;
        }).join('');
        const jsonl = log.map((e: any) => JSON.stringify(e)).join('\n');
        const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>CVP Agent Studio — Traces</title><style>
            body{font-family:'Segoe UI',sans-serif;background:#1e1e1e;color:#ccc;padding:16px;font-size:12px;}
            h1{color:#4fc3f7;font-size:16px;margin-bottom:12px;}
            .entry{border:1px solid #333;border-radius:6px;padding:12px;margin-bottom:12px;background:#252526;}
            .entry-header{display:flex;gap:12px;margin-bottom:8px;align-items:center;}
            .ts{color:#666;font-size:11px;}
            .agent{background:rgba(79,195,247,0.15);color:#4fc3f7;padding:2px 8px;border-radius:3px;font-size:11px;font-weight:600;}
            .tokens{color:#78909c;font-size:11px;margin-left:auto;}
            .question{color:#e8f4fd;margin-bottom:8px;padding:6px;background:#1a2332;border-radius:4px;}
            .tools-section{margin-bottom:8px;}
            .tool-table{width:100%;border-collapse:collapse;font-size:11px;margin-top:4px;}
            .tool-table th{background:#333;padding:4px 8px;text-align:left;}
            .tool-table td{border-top:1px solid #333;padding:4px 8px;vertical-align:top;}
            .tool-table pre{margin:0;white-space:pre-wrap;word-break:break-all;font-size:10px;max-height:80px;overflow:auto;}
            .response pre{white-space:pre-wrap;word-break:break-all;font-size:11px;background:#1a1a1a;padding:8px;border-radius:4px;max-height:150px;overflow:auto;}
            .export-btn{background:#0e639c;color:#fff;border:none;padding:8px 16px;border-radius:4px;cursor:pointer;margin-bottom:16px;font-size:12px;}
            .export-btn:hover{background:#1177bb;}
            .count{color:#78909c;font-size:11px;margin-left:12px;}
        </style></head><body>
        <h1>CVP Agent Studio — Trace de Agentes</h1>
        <button class="export-btn" onclick="navigator.clipboard.writeText(document.getElementById('jsonl').value);alert('Copiado!')">Copiar como JSONL</button>
        <span class="count">${log.length} interações registradas</span>
        <textarea id="jsonl" style="display:none">${jsonl.replace(/</g, '&lt;')}</textarea>
        ${rows}
        </body></html>`;
        const win = window.open('', '_blank', 'width=1100,height=750,scrollbars=yes');
        if (win) { win.document.write(html); win.document.close(); }
    }

    protected async handleRunSync(): Promise<void> {
        this.statusMessage = 'Sincronizando com o backend...';
        this.statusKind = 'info';
        this.update();

        try {
            const online = await this.api.checkHealth();
            if (!online) {
                this.statusMessage = 'Backend inacessível — sincronização cancelada.';
                this.statusKind = 'error';
                this.update();
                return;
            }

            // Recarrega agentes e MCPs do backend
            const [agents, mcps] = await Promise.all([
                this.api.getAgents(),
                this.api.getMCPs(),
            ]);

            const antesAgentes = this.agents.length;
            const antesMcps   = this.mcps.length;

            this.agents = agents;
            this.mcps   = mcps;

            const novosAgentes = agents.length - antesAgentes;
            const novosMcps    = mcps.length   - antesMcps;

            const partes: string[] = [`${agents.length} agente(s), ${mcps.length} MCP(s) carregados.`];
            if (novosAgentes > 0) partes.push(`+${novosAgentes} agente(s) novo(s).`);
            if (novosMcps   > 0) partes.push(`+${novosMcps} MCP(s) novo(s).`);

            this.statusMessage = partes.join(' ');
            this.statusKind = 'success';

            // Abre terminal com caminho absoluto derivado do preload (window.electronTheiaCore.navriRoot)
            try {
                const navriRoot: string = ((window as any).electronTheiaCore?.navriRoot) || '';
                const syncScript = navriRoot
                    ? navriRoot.replace(/\\/g, '/') + '/backend/navri-sync/sync.js'
                    : 'backend/navri-sync/sync.js';
                await this.commandService.executeCommand('terminal:new');
                setTimeout(() => {
                    this.commandService.executeCommand('workbench.action.terminal.sendSequence', {
                        text: `node "${syncScript}"\r`
                    }).catch(() => { /* terminal pode não suportar sendSequence */ });
                }, 800);
            } catch (e) {
                // Terminal não disponível — já temos a mensagem de status
            }
        } catch (e: any) {
            this.statusMessage = `Erro ao sincronizar: ${e?.message ?? e}`;
            this.statusKind = 'error';
        }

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
                        onClick={() => this.handleRunSync()}
                    >
                        Realizar Sync
                    </button>
                    <button
                        className='navri-btn'
                        onClick={() => { try { (window as any).electronTheiaCore.requestReload(); } catch(e) { window.location.reload(); } }}
                    >
                        Recarregar Workspace
                    </button>
                    <button
                        className='navri-btn'
                        onClick={() => this.handleViewTraces()}
                    >
                        Ver Traces de Agentes
                    </button>
                </div>
                <div className='navri-footer'>
                    <span className={`navri-api-dot navri-api-dot-${this.api.apiOnline ? 'online' : 'offline'}`} />
                    {this.api.apiOnline ? 'API conectada' : 'API offline'} · servicosstdev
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

// ─── NavriArtifactWidget ─────────────────────────────────────────────────────

export class NavriArtifactWidget extends BaseWidget {
    static readonly ID_PREFIX = 'navri-artifact-';

    protected _payload: unknown;
    private _cv: HTMLCanvasElement;
    private _ro: ResizeObserver | null = null;

    constructor(id: string, payload: unknown) {
        super();
        this.id = id;
        this._payload = payload;
        const p = payload as any;
        this.title.label = (p && p.title) || 'Chart';
        this.title.iconClass = 'codicon codicon-graph-line';
        this.title.closable = true;
        this.title.caption = this.title.label;
        this.node.style.cssText = 'width:100%;height:100%;overflow:hidden;background:#1e1e1e;position:relative;';
        this._cv = document.createElement('canvas');
        this._cv.style.cssText = 'display:block;position:absolute;top:0;left:0;width:100%;height:100%;';
        this.node.appendChild(this._cv);
    }

    private _draw(): void {
        const el = this.node;
        const cv = this._cv;
        const w = el.offsetWidth || 900;
        const h = el.offsetHeight || 500;
        if (w < 10 || h < 10) return;
        cv.width = w; cv.height = h;
        const drawFn = (window as any)._navriDrawChart;
        if (typeof drawFn === 'function' && this._payload) {
            try { drawFn(this._payload, cv); } catch (e) { /* ignore */ }
        }
    }

    protected onAfterAttach(msg: import('@lumino/messaging').Message): void {
        super.onAfterAttach(msg);
        try {
            this._ro = new ResizeObserver(() => this._draw());
            this._ro.observe(this.node);
        } catch (e) { /* ignore */ }
        setTimeout(() => this._draw(), 100);
    }

    protected onAfterShow(msg: import('@lumino/messaging').Message): void {
        super.onAfterShow(msg);
        setTimeout(() => this._draw(), 50);
    }

    protected onResize(msg: import('@theia/core/shared/@lumino/messaging').Message): void {
        super.onResize(msg as any);
        this._draw();
    }

    protected onBeforeDetach(msg: import('@lumino/messaging').Message): void {
        if (this._ro) { this._ro.disconnect(); this._ro = null; }
        super.onBeforeDetach(msg);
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
