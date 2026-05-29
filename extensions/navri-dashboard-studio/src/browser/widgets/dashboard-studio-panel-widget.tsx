import * as React from 'react';
import { injectable, inject, postConstruct } from '@theia/core/shared/inversify';
import { ReactWidget, ApplicationShell } from '@theia/core/lib/browser';
import { DashboardDefinition, DashboardStatus } from '../../common/dashboard-studio-types';
import { DashboardStudioApiService } from '../services/dashboard-studio-api-service';
import { DashboardEditorWidget } from './dashboard-editor-widget';

@injectable()
export class DashboardStudioPanelWidget extends ReactWidget {

    static readonly ID = 'navri-dashboard-studio-panel';
    static readonly LABEL = 'Dashboard Studio';

    @inject(DashboardStudioApiService)
    protected readonly api: DashboardStudioApiService;

    @inject(ApplicationShell)
    protected readonly shell: ApplicationShell;

    protected dashboards: DashboardDefinition[] = [];
    protected loading = true;
    protected filterStatus: DashboardStatus | 'all' = 'all';
    protected search = '';
    protected error = '';

    @postConstruct()
    protected init(): void {
        this.id = DashboardStudioPanelWidget.ID;
        this.title.label = DashboardStudioPanelWidget.LABEL;
        this.title.caption = 'CVP Dashboard Studio';
        this.title.closable = true;
        this.title.iconClass = 'codicon codicon-graph';
        this.addClass('ds-panel-container');
        this.update();
        this.api.checkHealth().then(() => this.update());
        this.loadDashboards();
    }

    protected async loadDashboards(): Promise<void> {
        this.loading = true;
        this.error = '';
        this.update();
        try {
            const status = this.filterStatus !== 'all' ? this.filterStatus : undefined;
            const result = await this.api.listDashboards(status, this.search || undefined);
            // result is PagedResponse<DashboardDefinition> — handle both .data and .items field names
            const items = result?.data ?? (result as any)?.items ?? (Array.isArray(result) ? result : []);
            this.dashboards = items;
        } catch (e: any) {
            this.error = e?.message ?? 'Erro ao carregar dashboards.';
            this.dashboards = [];
        } finally {
            this.loading = false;
            this.update();
        }
    }

    protected openEditor(dashboardId?: string): void {
        const id = DashboardEditorWidget.ID_PREFIX + (dashboardId ?? 'new-' + Date.now());
        const existing = this.shell.getWidgetById(id);
        if (existing) {
            this.shell.activateWidget(id);
            return;
        }
        const w = new DashboardEditorWidget(id, this.api, dashboardId, () => this.loadDashboards());
        this.shell.addWidget(w, { area: 'main' });
        this.shell.activateWidget(id);
    }

    protected async handleDelete(id: string, title: string): Promise<void> {
        if (!confirm(`Arquivar dashboard "${title}"?`)) return;
        try {
            await this.api.archiveDashboard(id);
            await this.loadDashboards();
        } catch (e: any) {
            this.error = e?.message ?? 'Erro ao arquivar.';
            this.update();
        }
    }

    protected async handleDuplicate(id: string): Promise<void> {
        try {
            await this.api.duplicateDashboard(id);
            await this.loadDashboards();
        } catch (e: any) {
            this.error = e?.message ?? 'Erro ao duplicar.';
            this.update();
        }
    }

    protected render(): React.ReactNode {
        return (
            <div className='ds-panel'>
                {/* Header */}
                <div className='ds-panel-header'>
                    <div className='ds-panel-logo'>
                        <span className='ds-panel-logo-icon'>◈</span>
                        <div>
                            <div className='ds-panel-logo-title'>Dashboard Studio</div>
                            <div className='ds-panel-logo-sub'>CVP Agentic Workspace</div>
                        </div>
                    </div>
                    <button className='ds-btn ds-btn-primary ds-btn-full' onClick={() => this.openEditor()}>
                        + Novo Dashboard
                    </button>
                </div>

                {/* Search */}
                <div className='ds-panel-search'>
                    <input className='ds-input' placeholder='Buscar dashboards...'
                        value={this.search}
                        onChange={e => { this.search = (e.target as HTMLInputElement).value; this.update(); }}
                        onKeyDown={e => { if (e.key === 'Enter') this.loadDashboards(); }}
                    />
                </div>

                {/* Filters */}
                <div className='ds-filter-tabs'>
                    {(['all', 'draft', 'published', 'archived'] as const).map(s => (
                        <button key={s}
                            className={`ds-filter-tab ${this.filterStatus === s ? 'active' : ''}`}
                            onClick={() => { this.filterStatus = s; this.loadDashboards(); }}>
                            {s === 'all' ? 'Todos' : s === 'draft' ? 'Rascunho' : s === 'published' ? 'Publicados' : 'Arquivados'}
                        </button>
                    ))}
                </div>

                {/* Content */}
                {this.loading && (
                    <div className='ds-panel-loading'>
                        <span className='ds-spinner' />
                        Carregando...
                    </div>
                )}

                {!this.loading && this.error && (
                    <div className='ds-panel-error'>
                        <span>⚠ {this.error}</span>
                        <button className='ds-btn' onClick={() => this.loadDashboards()}>Tentar novamente</button>
                    </div>
                )}

                {!this.loading && !this.error && this.dashboards.length === 0 && (
                    <div className='ds-panel-empty'>
                        <div style={{ fontSize: '24px', marginBottom: '8px' }}>◈</div>
                        <div>Nenhum dashboard encontrado.</div>
                        <button className='ds-btn ds-btn-primary' style={{ marginTop: '12px' }} onClick={() => this.openEditor()}>
                            Criar primeiro dashboard
                        </button>
                    </div>
                )}

                {!this.loading && this.dashboards.length > 0 && (
                    <ul className='ds-dashboard-list'>
                        {this.dashboards.map(d => (
                            <DashboardListItem
                                key={d.id}
                                dashboard={d}
                                onOpen={() => this.openEditor(d.id)}
                                onDuplicate={() => this.handleDuplicate(d.id)}
                                onArchive={() => this.handleDelete(d.id, d.title)}
                            />
                        ))}
                    </ul>
                )}

                {/* Footer */}
                <div className='ds-panel-footer'>
                    <span className={`ds-api-dot ds-api-dot-${this.api.apiOnline ? 'online' : 'offline'}`} />
                    {this.api.apiOnline ? 'API conectada' : 'API offline'} · {this.dashboards.length} dashboard(s)
                </div>
            </div>
        );
    }
}

// ─── List Item (presentational) ───────────────────────────────────────────────

function DashboardListItem({ dashboard, onOpen, onDuplicate, onArchive }: {
    dashboard: DashboardDefinition;
    onOpen: () => void;
    onDuplicate: () => void;
    onArchive: () => void;
}): React.ReactElement {
    const [menuOpen, setMenuOpen] = React.useState(false);
    const statusColor: Record<string, string> = { draft: '#ffb74d', published: '#81c784', archived: '#888' };

    return (
        <li className='ds-list-item'>
            <button className='ds-list-item-main' onClick={onOpen}>
                <div className='ds-list-item-title'>{dashboard.title}</div>
                <div className='ds-list-item-meta'>
                    <span className='ds-status-dot' style={{ background: statusColor[dashboard.status] ?? '#888' }} />
                    <span className='ds-list-item-status'>{statusLabel(dashboard.status)}</span>
                    <span className='ds-list-item-version'>v{dashboard.version}</span>
                    {dashboard.widgets && <span className='ds-list-item-count'>{dashboard.widgets.length} widget(s)</span>}
                </div>
                {dashboard.description && (
                    <div className='ds-list-item-desc'>{dashboard.description}</div>
                )}
            </button>
            <div className='ds-list-item-actions' style={{ position: 'relative' }}>
                <button className='ds-icon-btn' title='Mais ações' onClick={() => setMenuOpen(!menuOpen)}>⋯</button>
                {menuOpen && (
                    <div className='ds-dropdown' onMouseLeave={() => setMenuOpen(false)}>
                        <button className='ds-dropdown-item' onClick={() => { onOpen(); setMenuOpen(false); }}>Abrir / Editar</button>
                        <button className='ds-dropdown-item' onClick={() => { onDuplicate(); setMenuOpen(false); }}>Duplicar</button>
                        <button className='ds-dropdown-item ds-dropdown-item-danger' onClick={() => { onArchive(); setMenuOpen(false); }}>Arquivar</button>
                    </div>
                )}
            </div>
        </li>
    );
}

function statusLabel(s: string): string {
    return s === 'draft' ? 'Rascunho' : s === 'published' ? 'Publicado' : s === 'archived' ? 'Arquivado' : s;
}
