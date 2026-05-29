import * as React from 'react';
import { BaseWidget } from '@theia/core/lib/browser';
import {
    DashboardDefinition, DashboardWidget, DashboardDataFunction,
    DashboardDataProduct, WidgetWithData, SemanticBinding,
    CreateWidgetRequest, CreateDataFunctionRequest
} from '../../common/dashboard-studio-types';
import { DashboardStudioApiService } from '../services/dashboard-studio-api-service';
import { DashboardPreview } from '../components/DashboardPreview';
import { WidgetForm } from '../components/WidgetForm';

export class DashboardEditorWidget extends BaseWidget {
    static readonly ID_PREFIX = 'navri-dashboard-editor-';

    private readonly _root: HTMLElement;
    private _reactRoot: { render(el: React.ReactElement): void; unmount(): void } | undefined;
    private readonly _api: DashboardStudioApiService;
    private readonly _dashboardId?: string;
    private readonly _onSaved: () => void;

    constructor(id: string, api: DashboardStudioApiService, dashboardId: string | undefined, onSaved: () => void) {
        super();
        this.id = id;
        this._api = api;
        this._dashboardId = dashboardId;
        this._onSaved = onSaved;

        this.title.label = dashboardId ? 'Carregando…' : 'Novo Dashboard';
        this.title.iconClass = 'codicon codicon-graph';
        this.title.closable = true;
        this.title.caption = 'CVP Dashboard Studio — Editor';

        this.node.style.cssText = 'width:100%;height:100%;overflow:hidden;background:#1e1e1e;';
        this._root = document.createElement('div');
        this._root.style.cssText = 'width:100%;height:100%;';
        this.node.appendChild(this._root);
    }

    protected onAfterAttach(): void {
        if (!this._reactRoot) {
            // React 18 createRoot (same API Theia uses in react-dialog.js)
            const { createRoot } = require('react-dom/client') as { createRoot: (el: Element) => { render(e: React.ReactElement): void; unmount(): void } };
            this._reactRoot = createRoot(this._root);
        }
        this._reactRoot.render(
            <DashboardEditorApp
                api={this._api}
                dashboardId={this._dashboardId}
                onTitleChange={(t: string) => { this.title.label = t; }}
                onSaved={this._onSaved}
            />
        );
    }

    protected onBeforeDetach(): void {
        this._reactRoot?.unmount();
        this._reactRoot = undefined;
    }
}

// ─── Main App Component ───────────────────────────────────────────────────────

interface EditorAppProps {
    api: DashboardStudioApiService;
    dashboardId?: string;
    onTitleChange: (title: string) => void;
    onSaved: () => void;
}

function DashboardEditorApp({ api, dashboardId, onTitleChange, onSaved }: EditorAppProps): React.ReactElement {
    const [dashboard, setDashboard] = React.useState<DashboardDefinition | null>(null);
    const [widgetsWithData, setWidgetsWithData] = React.useState<WidgetWithData[]>([]);
    const [dataFunctions, setDataFunctions] = React.useState<DashboardDataFunction[]>([]);
    const [dataProducts, setDataProducts] = React.useState<DashboardDataProduct[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [saving, setSaving] = React.useState(false);
    const [publishing, setPublishing] = React.useState(false);
    const [error, setError] = React.useState('');
    const [successMsg, setSuccessMsg] = React.useState('');
    const [showTitleEdit, setShowTitleEdit] = React.useState(false);
    const [titleDraft, setTitleDraft] = React.useState('');

    // Load on mount
    React.useEffect(() => {
        init();
    }, []);

    async function init(): Promise<void> {
        setLoading(true);
        try {
            const [dfs, dps] = await Promise.all([
                api.listDataFunctions().catch(() => [] as DashboardDataFunction[]),
                api.listDataProducts().catch(() => [] as DashboardDataProduct[])
            ]);
            setDataFunctions(Array.isArray(dfs) ? dfs : []);
            setDataProducts(Array.isArray(dps) ? dps : []);

            if (dashboardId) {
                const d = await api.getDashboard(dashboardId);
                setDashboard(d);
                onTitleChange(d.title);
                if (d.widgets && d.widgets.length > 0) {
                    const normalized = d.widgets.map(normalizeWidget);
                    const wwd: WidgetWithData[] = normalized.map(w => ({ widget: w, data: null, loading: true, error: undefined }));
                    setWidgetsWithData(wwd);
                    loadAllWidgetData(normalized);
                }
            } else {
                // New dashboard — create immediately as draft
                const d = await api.createDashboard({ title: 'Novo Dashboard' });
                setDashboard(d);
                onTitleChange(d.title);
            }
        } catch (e: any) {
            setError(e?.message ?? 'Erro ao inicializar editor.');
        } finally {
            setLoading(false);
        }
    }

    async function loadAllWidgetData(widgets: DashboardWidget[]): Promise<void> {
        const results = await Promise.allSettled(
            widgets.map(w => api.executeDataFunction(w.dataFunctionKey))
        );
        setWidgetsWithData(widgets.map((w, i) => {
            const r = results[i];
            return r.status === 'fulfilled'
                ? { widget: w, data: r.value, loading: false }
                : { widget: w, data: null, loading: false, error: (r.reason as any)?.message ?? 'Erro' };
        }));
    }

    async function refreshWidget(widgetId: string): Promise<void> {
        const wwd = widgetsWithData.find(x => x.widget.id === widgetId);
        if (!wwd) return;
        setWidgetsWithData(prev => prev.map(x => x.widget.id === widgetId ? { ...x, loading: true, error: undefined } : x));
        try {
            const data = await api.executeDataFunction(wwd.widget.dataFunctionKey);
            setWidgetsWithData(prev => prev.map(x => x.widget.id === widgetId ? { ...x, data, loading: false } : x));
        } catch (e: any) {
            setWidgetsWithData(prev => prev.map(x => x.widget.id === widgetId ? { ...x, loading: false, error: e?.message } : x));
        }
    }

    async function deleteWidget(widgetId: string): Promise<void> {
        if (!dashboard) return;
        try {
            await api.deleteWidget(dashboard.id, widgetId);
            setWidgetsWithData(prev => prev.filter(x => x.widget.id !== widgetId));
        } catch (e: any) {
            setError(e?.message ?? 'Erro ao remover widget.');
        }
    }

    async function handleAddWidget(req: CreateWidgetRequest): Promise<void> {
        if (!dashboard) return;
        const widget = await api.createWidget(dashboard.id, req);
        setWidgetsWithData(prev => [...prev, { widget, data: null, loading: true }]);
        try {
            const data = await api.executeDataFunction(widget.dataFunctionKey);
            setWidgetsWithData(prev => prev.map(x => x.widget.id === widget.id ? { ...x, data, loading: false } : x));
        } catch (e: any) {
            setWidgetsWithData(prev => prev.map(x => x.widget.id === widget.id ? { ...x, loading: false, error: e?.message } : x));
        }
        flash('Widget adicionado!');
    }

    async function handleRenameWidget(widgetId: string, title: string): Promise<void> {
        if (!dashboard) return;
        const wwd = widgetsWithData.find(x => x.widget.id === widgetId);
        if (!wwd) return;
        const w = wwd.widget;
        setWidgetsWithData(prev => prev.map(x =>
            x.widget.id === widgetId ? { ...x, widget: { ...x.widget, title } } : x
        ));
        api.updateWidget(dashboard.id, widgetId, {
            title,
            widgetType: w.widgetType,
            dataFunctionKey: w.dataFunctionKey,
            semanticBindingJson: w.semanticBindingJson,
            configJson: w.configJson ?? undefined,
            positionJson: w.positionJson ?? undefined,
            sortOrder: w.sortOrder,
        }).catch(() => undefined);
    }

    async function handleUpdateBinding(widgetId: string, binding: SemanticBinding): Promise<void> {
        if (!dashboard) return;
        const wwd = widgetsWithData.find(x => x.widget.id === widgetId);
        if (!wwd) return;
        const w = wwd.widget;
        // Atualiza estado local imediatamente para re-renderizar o gráfico
        setWidgetsWithData(prev => prev.map(x =>
            x.widget.id === widgetId ? { ...x, widget: { ...x.widget, semanticBindingJson: binding } } : x
        ));
        // Persiste no backend em paralelo
        api.updateWidget(dashboard.id, widgetId, {
            title: w.title,
            widgetType: w.widgetType,
            dataFunctionKey: w.dataFunctionKey,
            semanticBindingJson: binding,
            configJson: w.configJson ?? undefined,
            positionJson: w.positionJson ?? undefined,
            sortOrder: w.sortOrder,
        }).catch(() => undefined);
    }

    async function handleCreateDataFunction(req: CreateDataFunctionRequest): Promise<void> {
        await api.createDataFunction(req);
        // Reload full list to ensure correct field names regardless of API response format
        const dfs = await api.listDataFunctions().catch(() => [] as DashboardDataFunction[]);
        setDataFunctions(Array.isArray(dfs) ? dfs : []);
        flash('Data Function criada!');
    }

    async function handleSave(): Promise<void> {
        if (!dashboard) return;
        setSaving(true);
        try {
            const updated = await api.updateDashboard(dashboard.id, { title: dashboard.title, description: dashboard.description });
            setDashboard(updated);
            onSaved();
            flash('Salvo!');
        } catch (e: any) {
            setError(e?.message ?? 'Erro ao salvar.');
        } finally {
            setSaving(false);
        }
    }

    async function handlePublish(): Promise<void> {
        if (!dashboard) return;
        if (!confirm('Publicar este dashboard? Isso criará uma nova versão publicada.')) return;
        setPublishing(true);
        try {
            const updated = await api.publishDashboard(dashboard.id);
            setDashboard(updated);
            onSaved();
            flash('Dashboard publicado!');
        } catch (e: any) {
            setError(e?.message ?? 'Erro ao publicar.');
        } finally {
            setPublishing(false);
        }
    }

    async function handleRenameConfirm(): Promise<void> {
        if (!dashboard || !titleDraft.trim()) return;
        try {
            const updated = await api.updateDashboard(dashboard.id, { title: titleDraft.trim() });
            setDashboard(updated);
            onTitleChange(updated.title);
            setShowTitleEdit(false);
        } catch (e: any) {
            setError(e?.message ?? 'Erro ao renomear.');
        }
    }

    function flash(msg: string): void {
        setSuccessMsg(msg);
        setTimeout(() => setSuccessMsg(''), 2500);
    }

    if (loading) {
        return (
            <div className='ds-editor-loading'>
                <span className='ds-spinner ds-spinner-lg' />
                <div>Carregando editor...</div>
            </div>
        );
    }

    if (error && !dashboard) {
        return (
            <div className='ds-editor-error'>
                <div>⚠ {error}</div>
                <button className='ds-btn' onClick={init}>Tentar novamente</button>
            </div>
        );
    }

    return (
        <div className='ds-editor'>
            {/* Toolbar */}
            <div className='ds-editor-toolbar'>
                <div className='ds-editor-toolbar-left'>
                    {showTitleEdit ? (
                        <div className='ds-title-edit'>
                            <input className='ds-input ds-input-inline' value={titleDraft}
                                onChange={e => setTitleDraft(e.target.value)}
                                onKeyDown={e => { if (e.key === 'Enter') handleRenameConfirm(); if (e.key === 'Escape') setShowTitleEdit(false); }}
                                autoFocus />
                            <button className='ds-btn ds-btn-sm ds-btn-primary' onClick={handleRenameConfirm}>OK</button>
                            <button className='ds-btn ds-btn-sm' onClick={() => setShowTitleEdit(false)}>✕</button>
                        </div>
                    ) : (
                        <button className='ds-editor-title' onClick={() => { setTitleDraft(dashboard?.title ?? ''); setShowTitleEdit(true); }}>
                            {dashboard?.title ?? 'Dashboard'}
                            <span className='ds-edit-icon'>✎</span>
                        </button>
                    )}
                    <span className={`ds-status-badge ds-status-${dashboard?.status}`}>
                        {statusLabel(dashboard?.status)}
                    </span>
                    <span className='ds-version-badge'>v{dashboard?.version ?? 1}</span>
                </div>
                <div className='ds-editor-toolbar-right'>
                    {successMsg && <span className='ds-flash-msg'>✓ {successMsg}</span>}
                    {error && <span className='ds-flash-msg ds-flash-error'>⚠ {error}</span>}
                    <button className='ds-btn' onClick={handleSave} disabled={saving}>{saving ? 'Salvando…' : 'Salvar'}</button>
                    <button className='ds-btn ds-btn-primary' onClick={handlePublish} disabled={publishing || dashboard?.status === 'published'}>
                        {publishing ? 'Publicando…' : 'Publicar'}
                    </button>
                </div>
            </div>

            {/* Body: form left + preview right */}
            <div className='ds-editor-body'>
                <div className='ds-editor-left'>
                    <WidgetForm
                        dataFunctions={dataFunctions}
                        dataProducts={dataProducts}
                        onAddWidget={handleAddWidget}
                        onCreateDataFunction={handleCreateDataFunction}
                        loading={false}
                    />
                </div>
                <div className='ds-editor-right'>
                    <DashboardPreview
                        widgets={widgetsWithData}
                        onRefreshWidget={refreshWidget}
                        onDeleteWidget={deleteWidget}
                        onUpdateBinding={handleUpdateBinding}
                        onRenameWidget={handleRenameWidget}
                    />
                </div>
            </div>
        </div>
    );
}

function parseJsonField<T>(v: unknown): T | undefined {
    if (!v) return undefined;
    if (typeof v === 'object') return v as T;
    try { return JSON.parse(v as string) as T; } catch { return undefined; }
}

function normalizeWidget(w: DashboardWidget): DashboardWidget {
    return {
        ...w,
        semanticBindingJson: parseJsonField(w.semanticBindingJson),
        configJson: parseJsonField(w.configJson),
        positionJson: parseJsonField(w.positionJson),
    };
}

function statusLabel(s?: string): string {
    return s === 'draft' ? 'Rascunho' : s === 'published' ? 'Publicado' : s === 'archived' ? 'Arquivado' : s ?? '';
}
