import * as React from 'react';
import { DashboardWidget, SemanticBinding, WidgetWithData } from '../../common/dashboard-studio-types';
import { ArtifactRenderer } from './charts/ArtifactRenderer';

interface DashboardPreviewProps {
    widgets: WidgetWithData[];
    onRefreshWidget: (widgetId: string) => void;
    onDeleteWidget: (widgetId: string) => void;
    onUpdateBinding: (widgetId: string, binding: SemanticBinding) => Promise<void>;
    onRenameWidget: (widgetId: string, title: string) => Promise<void>;
}

export function DashboardPreview({ widgets, onRefreshWidget, onDeleteWidget, onUpdateBinding, onRenameWidget }: DashboardPreviewProps): React.ReactElement {
    if (widgets.length === 0) {
        return (
            <div className='ds-preview-empty'>
                <div className='ds-preview-empty-icon'>◈</div>
                <div className='ds-preview-empty-title'>Nenhum widget adicionado</div>
                <div className='ds-preview-empty-sub'>Use o formulário à esquerda para adicionar gráficos e métricas ao dashboard.</div>
            </div>
        );
    }

    return (
        <div className='ds-preview-grid'>
            {widgets.map(wwd => (
                <WidgetCard key={wwd.widget.id} wwd={wwd} onRefresh={onRefreshWidget} onDelete={onDeleteWidget} onUpdateBinding={onUpdateBinding} onRename={onRenameWidget} />
            ))}
        </div>
    );
}

function WidgetCard({ wwd, onRefresh, onDelete, onUpdateBinding, onRename }: {
    wwd: WidgetWithData;
    onRefresh: (id: string) => void;
    onDelete: (id: string) => void;
    onUpdateBinding: (widgetId: string, binding: SemanticBinding) => Promise<void>;
    onRename: (widgetId: string, title: string) => Promise<void>;
}): React.ReactElement {
    const { widget, data, loading, error } = wwd;
    const [showBinding, setShowBinding] = React.useState(false);
    const [xAxis, setXAxis] = React.useState(widget.semanticBindingJson?.xAxis ?? '');
    const [yAxis, setYAxis] = React.useState(widget.semanticBindingJson?.yAxis ?? '');
    const [cohortKey, setCohortKey] = React.useState(widget.semanticBindingJson?.cohortKey ?? '');
    const [periodKey, setPeriodKey] = React.useState(widget.semanticBindingJson?.periodKey ?? '');
    const [valueKey, setValueKey] = React.useState(widget.semanticBindingJson?.valueKey ?? '');
    const [saving, setSaving] = React.useState(false);
    const isCohort = widget.widgetType.replace(/-/g, '_') === 'cohort_heatmap';
    const [editingTitle, setEditingTitle] = React.useState(false);
    const [titleDraft, setTitleDraft] = React.useState(widget.title);
    const [confirmDelete, setConfirmDelete] = React.useState(false);

    async function commitTitle(): Promise<void> {
        setEditingTitle(false);
        if (titleDraft.trim() && titleDraft.trim() !== widget.title) {
            await onRename(widget.id, titleDraft.trim()).catch(() => setTitleDraft(widget.title));
        } else {
            setTitleDraft(widget.title);
        }
    }

    const cols = data?.columns ?? [];

    async function applyBinding(): Promise<void> {
        setSaving(true);
        try {
            const binding: SemanticBinding = {};
            if (isCohort) {
                if (cohortKey) binding.cohortKey = cohortKey;
                if (periodKey) binding.periodKey = periodKey;
                if (valueKey)  binding.valueKey  = valueKey;
            } else {
                if (xAxis) binding.xAxis = xAxis;
                if (yAxis) binding.yAxis = yAxis;
            }
            await onUpdateBinding(widget.id, binding);
            setShowBinding(false);
        } catch (e: any) {
            alert('Erro ao salvar: ' + (e?.message ?? String(e)));
        } finally {
            setSaving(false);
        }
    }

    return (
        <div className='ds-widget-card'>
            <div className='ds-widget-card-header'>
                {editingTitle ? (
                    <input
                        className='ds-input ds-input-inline ds-widget-title-input'
                        value={titleDraft}
                        autoFocus
                        onChange={e => setTitleDraft(e.target.value)}
                        onBlur={commitTitle}
                        onKeyDown={e => { if (e.key === 'Enter') commitTitle(); if (e.key === 'Escape') { setTitleDraft(widget.title); setEditingTitle(false); } }}
                    />
                ) : (
                    <span className='ds-widget-card-title' title='Clique para renomear' onClick={() => setEditingTitle(true)} style={{ cursor: 'text' }}>
                        {widget.title}
                    </span>
                )}
                <div className='ds-widget-card-actions'>
                    <span className='ds-widget-type-badge'>{widgetTypeLabel(widget.widgetType)}</span>
                    {cols.length > 0 && (
                        <button className={`ds-icon-btn ${showBinding ? 'active' : ''}`} title='Configurar eixos' onClick={() => setShowBinding(v => !v)}>⚙</button>
                    )}
                    <button className='ds-icon-btn' title='Atualizar dados' onClick={() => onRefresh(widget.id)}>↻</button>
                    <button className='ds-icon-btn ds-icon-btn-danger' title='Remover widget'
                        onClick={() => setConfirmDelete(true)}>✕</button>
                </div>
            </div>

            {confirmDelete && (
                <div className='ds-confirm-bar'>
                    <span className='ds-confirm-text'>Remover widget?</span>
                    <button className='ds-btn ds-btn-sm ds-btn-danger' onClick={() => { setConfirmDelete(false); onDelete(widget.id); }}>Remover</button>
                    <button className='ds-btn ds-btn-sm' onClick={() => setConfirmDelete(false)}>Cancelar</button>
                </div>
            )}

            {showBinding && cols.length > 0 && (
                <div className='ds-binding-panel'>
                    {isCohort ? (<>
                        <div className='ds-binding-row'>
                            <label className='ds-label'>Safra (linhas)</label>
                            <select className='ds-select ds-select-sm' value={cohortKey} onChange={e => setCohortKey(e.target.value)}>
                                <option value=''>Auto ({cols[0]})</option>
                                {cols.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div className='ds-binding-row'>
                            <label className='ds-label'>Mês de Vida (colunas)</label>
                            <select className='ds-select ds-select-sm' value={periodKey} onChange={e => setPeriodKey(e.target.value)}>
                                <option value=''>Auto ({cols[1] ?? cols[0]})</option>
                                {cols.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div className='ds-binding-row'>
                            <label className='ds-label'>Valor (células)</label>
                            <select className='ds-select ds-select-sm' value={valueKey} onChange={e => setValueKey(e.target.value)}>
                                <option value=''>Auto ({cols[2] ?? cols[0]})</option>
                                {cols.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                    </>) : (<>
                        <div className='ds-binding-row'>
                            <label className='ds-label'>Eixo X</label>
                            <select className='ds-select ds-select-sm' value={xAxis} onChange={e => setXAxis(e.target.value)}>
                                <option value=''>Auto ({cols[0]})</option>
                                {cols.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div className='ds-binding-row'>
                            <label className='ds-label'>Eixo Y / Valor</label>
                            <select className='ds-select ds-select-sm' value={yAxis} onChange={e => setYAxis(e.target.value)}>
                                <option value=''>Auto ({cols[1] ?? cols[0]})</option>
                                {cols.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                    </>)}
                    <button className='ds-btn ds-btn-primary ds-btn-sm' onClick={applyBinding} disabled={saving}>
                        {saving ? 'Salvando…' : 'Aplicar'}
                    </button>
                </div>
            )}

            <div className='ds-widget-card-body'>
                {loading && <WidgetSkeleton />}
                {!loading && error && <WidgetError error={error} />}
                {!loading && !error && data && <ArtifactRenderer widget={widget} data={data} />}
                {!loading && !error && !data && <WidgetNoData fn={widget.dataFunctionKey} />}
            </div>
            {data && !loading && (
                <div className='ds-widget-card-footer'>
                    <span>{data.rowCount} linhas</span>
                    <span>{data.elapsedMs}ms</span>
                    <span className='ds-widget-fn-key'>{widget.dataFunctionKey}</span>
                </div>
            )}
        </div>
    );
}

function WidgetSkeleton(): React.ReactElement {
    return (
        <div className='ds-widget-skeleton'>
            <div className='ds-skeleton-bar' style={{ width: '80%', height: '120px' }} />
            <div className='ds-skeleton-bar' style={{ width: '60%', height: '12px', marginTop: '8px' }} />
            <div className='ds-skeleton-bar' style={{ width: '40%', height: '10px', marginTop: '4px' }} />
        </div>
    );
}

function WidgetError({ error }: { error: string }): React.ReactElement {
    return (
        <div className='ds-widget-error'>
            <span className='ds-widget-error-icon'>⚠</span>
            <span>{error}</span>
        </div>
    );
}

function WidgetNoData({ fn }: { fn: string }): React.ReactElement {
    return (
        <div className='ds-widget-no-data'>
            <div>Sem dados para "{fn}"</div>
            <div style={{ fontSize: '10px', marginTop: '4px', color: '#555' }}>Verifique se a Data Function existe e está ativa.</div>
        </div>
    );
}

function widgetTypeLabel(type: DashboardWidget['widgetType']): string {
    const map: Record<string, string> = {
        bar_chart: 'Barras', line_chart: 'Linha', pie_chart: 'Pizza',
        kpi_card: 'KPI', table: 'Tabela', filter: 'Filtro', cohort_heatmap: 'Heatmap'
    };
    return map[type.replace(/-/g, '_')] ?? type;
}
