import * as React from 'react';
import { DashboardWidget, DataFunctionResult, HeatmapThreshold, SemanticBinding, WidgetConfig } from '../../../common/dashboard-studio-types';

// ─── Paleta CVP ───────────────────────────────────────────────────────────────
const CVP_COLORS = ['#4fc3f7', '#81c784', '#ffb74d', '#e57373', '#ba68c8', '#4dd0e1', '#aed581', '#ffd54f'];

function colIdx(cols: string[], name?: string): number {
    if (!name) return -1;
    const i = cols.findIndex(c => c.toLowerCase() === name.toLowerCase());
    return i >= 0 ? i : 0;
}

function numVal(v: unknown): number {
    const n = parseFloat(String(v ?? 0).replace(/[^0-9.-]/g, ''));
    return isNaN(n) ? 0 : n;
}

function fmtNum(v: number, cfg?: WidgetConfig): string {
    if (cfg?.format === 'currency') return 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (cfg?.format === 'percent') return v.toFixed(1) + '%';
    if (v >= 1_000_000) return (v / 1_000_000).toFixed(1) + 'M';
    if (v >= 1_000) return (v / 1_000).toFixed(1) + 'k';
    return v.toLocaleString('pt-BR');
}

// ─── Bar Chart ────────────────────────────────────────────────────────────────
export function BarChartRenderer({ data, binding, config }: {
    data: DataFunctionResult;
    binding?: SemanticBinding;
    config?: WidgetConfig;
}): React.ReactElement {
    const W = 560, H = 260, PAD = { top: 20, right: 20, bottom: 60, left: 60 };
    const chartW = W - PAD.left - PAD.right;
    const chartH = H - PAD.top - PAD.bottom;

    const xCol = colIdx(data.columns, binding?.xAxis);
    const yCol = colIdx(data.columns, binding?.yAxis ?? data.columns[1]);
    const colors = config?.colors ?? CVP_COLORS;

    const rows = data.rows.slice(0, 20);
    const values = rows.map(r => numVal(r[yCol]));
    const maxVal = Math.max(...values, 1);
    const barW = chartW / rows.length;

    const yTicks = 5;
    const step = maxVal / yTicks;

    return (
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: '100%' }}>
            {/* Grid lines */}
            {Array.from({ length: yTicks + 1 }, (_, i) => {
                const y = PAD.top + chartH - (i / yTicks) * chartH;
                const val = step * i;
                return (
                    <g key={i}>
                        <line x1={PAD.left} y1={y} x2={PAD.left + chartW} y2={y}
                            stroke='#333' strokeWidth='1' strokeDasharray='3,3' />
                        <text x={PAD.left - 6} y={y + 4} textAnchor='end'
                            fill='#888' fontSize='10'>{fmtNum(val, config)}</text>
                    </g>
                );
            })}
            {/* Bars */}
            {rows.map((row, i) => {
                const barH = (values[i] / maxVal) * chartH;
                const x = PAD.left + i * barW + barW * 0.1;
                const y = PAD.top + chartH - barH;
                const color = colors[i % colors.length];
                const label = String(row[xCol] ?? '');
                return (
                    <g key={i}>
                        <rect x={x} y={y} width={barW * 0.8} height={barH}
                            fill={color} rx='3' opacity='0.85' />
                        <text
                            x={x + barW * 0.4} y={PAD.top + chartH + 14}
                            textAnchor='middle' fill='#aaa' fontSize='9'
                            transform={`rotate(-35, ${x + barW * 0.4}, ${PAD.top + chartH + 14})`}
                        >
                            {label.length > 10 ? label.substring(0, 10) + '…' : label}
                        </text>
                        {barH > 16 && (
                            <text x={x + barW * 0.4} y={y - 4}
                                textAnchor='middle' fill='#ccc' fontSize='9'>
                                {fmtNum(values[i], config)}
                            </text>
                        )}
                    </g>
                );
            })}
            {/* Axes */}
            <line x1={PAD.left} y1={PAD.top} x2={PAD.left} y2={PAD.top + chartH} stroke='#555' strokeWidth='1.5' />
            <line x1={PAD.left} y1={PAD.top + chartH} x2={PAD.left + chartW} y2={PAD.top + chartH} stroke='#555' strokeWidth='1.5' />
        </svg>
    );
}

// ─── Line Chart ───────────────────────────────────────────────────────────────
export function LineChartRenderer({ data, binding, config }: {
    data: DataFunctionResult;
    binding?: SemanticBinding;
    config?: WidgetConfig;
}): React.ReactElement {
    const W = 560, H = 260, PAD = { top: 20, right: 20, bottom: 60, left: 60 };
    const chartW = W - PAD.left - PAD.right;
    const chartH = H - PAD.top - PAD.bottom;

    const xCol = colIdx(data.columns, binding?.xAxis);
    const yCol = colIdx(data.columns, binding?.yAxis ?? data.columns[1]);
    const color = (config?.colors ?? CVP_COLORS)[0];

    const rows = data.rows.slice(0, 50);
    const values = rows.map(r => numVal(r[yCol]));
    const maxVal = Math.max(...values, 1);
    const minVal = Math.min(...values, 0);
    const range = maxVal - minVal || 1;

    const pts = rows.map((_, i) => {
        const x = PAD.left + (i / Math.max(rows.length - 1, 1)) * chartW;
        const y = PAD.top + chartH - ((values[i] - minVal) / range) * chartH;
        return `${x},${y}`;
    });

    const areaPath = pts.length > 0
        ? `M${PAD.left},${PAD.top + chartH} L${pts.join(' L')} L${PAD.left + chartW},${PAD.top + chartH} Z`
        : '';

    const yTicks = 5;
    return (
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: '100%' }}>
            <defs>
                <linearGradient id='lineGrad' x1='0' y1='0' x2='0' y2='1'>
                    <stop offset='0%' stopColor={color} stopOpacity='0.3' />
                    <stop offset='100%' stopColor={color} stopOpacity='0.02' />
                </linearGradient>
            </defs>
            {/* Grid */}
            {Array.from({ length: yTicks + 1 }, (_, i) => {
                const y = PAD.top + chartH - (i / yTicks) * chartH;
                const val = minVal + (range * i / yTicks);
                return (
                    <g key={i}>
                        <line x1={PAD.left} y1={y} x2={PAD.left + chartW} y2={y}
                            stroke='#333' strokeWidth='1' strokeDasharray='3,3' />
                        <text x={PAD.left - 6} y={y + 4} textAnchor='end'
                            fill='#888' fontSize='10'>{fmtNum(val, config)}</text>
                    </g>
                );
            })}
            {/* Area fill */}
            {areaPath && <path d={areaPath} fill='url(#lineGrad)' />}
            {/* Line */}
            {pts.length > 1 && (
                <polyline points={pts.join(' ')} fill='none' stroke={color} strokeWidth='2.5' strokeLinejoin='round' />
            )}
            {/* X labels */}
            {rows.map((row, i) => {
                if (rows.length > 12 && i % Math.ceil(rows.length / 12) !== 0) return null;
                const x = PAD.left + (i / Math.max(rows.length - 1, 1)) * chartW;
                const label = String(row[xCol] ?? '');
                return (
                    <text key={i} x={x} y={PAD.top + chartH + 14}
                        textAnchor='middle' fill='#aaa' fontSize='9'
                        transform={`rotate(-30, ${x}, ${PAD.top + chartH + 14})`}>
                        {label.length > 8 ? label.substring(0, 8) + '…' : label}
                    </text>
                );
            })}
            {/* Axes */}
            <line x1={PAD.left} y1={PAD.top} x2={PAD.left} y2={PAD.top + chartH} stroke='#555' strokeWidth='1.5' />
            <line x1={PAD.left} y1={PAD.top + chartH} x2={PAD.left + chartW} y2={PAD.top + chartH} stroke='#555' strokeWidth='1.5' />
        </svg>
    );
}

// ─── Pie Chart ────────────────────────────────────────────────────────────────
export function PieChartRenderer({ data, binding, config }: {
    data: DataFunctionResult;
    binding?: SemanticBinding;
    config?: WidgetConfig;
}): React.ReactElement {
    const W = 300, H = 260, cx = 130, cy = 120, r = 90;
    const labelCol = colIdx(data.columns, binding?.label ?? binding?.xAxis);
    const valueCol = colIdx(data.columns, binding?.value ?? binding?.yAxis ?? data.columns[1]);
    const colors = config?.colors ?? CVP_COLORS;

    const rows = data.rows.slice(0, 10);
    const values = rows.map(r => numVal(r[valueCol]));
    const total = values.reduce((s, v) => s + v, 0) || 1;

    let angle = -Math.PI / 2;
    const slices = rows.map((row, i) => {
        const sweep = (values[i] / total) * 2 * Math.PI;
        const x1 = cx + r * Math.cos(angle);
        const y1 = cy + r * Math.sin(angle);
        angle += sweep;
        const x2 = cx + r * Math.cos(angle);
        const y2 = cy + r * Math.sin(angle);
        const large = sweep > Math.PI ? 1 : 0;
        return { path: `M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${large},1 ${x2},${y2} Z`, color: colors[i % colors.length], label: String(row[labelCol] ?? '') };
    });

    return (
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: '100%' }}>
            {slices.map((s, i) => (
                <path key={i} d={s.path} fill={s.color} stroke='#1e1e1e' strokeWidth='2' opacity='0.9' />
            ))}
            {/* Legend */}
            {slices.map((s, i) => (
                <g key={i} transform={`translate(220, ${16 + i * 20})`}>
                    <rect width='10' height='10' fill={s.color} rx='2' />
                    <text x='14' y='9' fill='#ccc' fontSize='10'>
                        {s.label.length > 12 ? s.label.substring(0, 12) + '…' : s.label}
                    </text>
                </g>
            ))}
        </svg>
    );
}

// ─── KPI Card ─────────────────────────────────────────────────────────────────
export function KpiCardRenderer({ data, binding, config }: {
    data: DataFunctionResult;
    binding?: SemanticBinding;
    config?: WidgetConfig;
}): React.ReactElement {
    const valueCol = colIdx(data.columns, binding?.value ?? binding?.yAxis ?? data.columns[0]);
    const labelCol = colIdx(data.columns, binding?.label ?? data.columns[1] ?? data.columns[0]);
    const row = data.rows[0];
    const value = row ? numVal(row[valueCol]) : 0;
    const label = row && data.columns.length > 1 ? String(row[labelCol] ?? '') : '';
    const color = (config?.colors ?? CVP_COLORS)[0];
    const prefix = config?.prefix ?? '';
    const unit = config?.unit ?? '';

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '16px' }}>
            <div style={{ fontSize: '36px', fontWeight: 700, color, letterSpacing: '-1px', lineHeight: 1 }}>
                {prefix}{fmtNum(value, config)}{unit}
            </div>
            {label && (
                <div style={{ marginTop: '8px', fontSize: '12px', color: '#888', textAlign: 'center' }}>
                    {label}
                </div>
            )}
            <div style={{ marginTop: '4px', fontSize: '10px', color: '#555' }}>
                {data.rowCount} {data.rowCount === 1 ? 'registro' : 'registros'} · {data.elapsedMs}ms
            </div>
        </div>
    );
}

// ─── Table ────────────────────────────────────────────────────────────────────
export function TableRenderer({ data }: { data: DataFunctionResult }): React.ReactElement {
    const [page, setPage] = React.useState(0);
    const perPage = 10;
    const totalPages = Math.ceil(data.rows.length / perPage);
    const pageRows = data.rows.slice(page * perPage, (page + 1) * perPage);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
            <div style={{ flex: 1, overflowY: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px' }}>
                    <thead>
                        <tr>
                            {data.columns.map((col, i) => (
                                <th key={i} style={{ padding: '6px 8px', textAlign: 'left', background: '#2a2a2a', color: '#aaa', borderBottom: '1px solid #444', fontWeight: 600, whiteSpace: 'nowrap' }}>
                                    {col}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {pageRows.map((row, ri) => (
                            <tr key={ri} style={{ background: ri % 2 === 0 ? 'transparent' : '#1e1e1e' }}>
                                {row.map((cell, ci) => (
                                    <td key={ci} style={{ padding: '5px 8px', color: '#ccc', borderBottom: '1px solid #2a2a2a', whiteSpace: 'nowrap', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {cell === null ? <span style={{ color: '#555' }}>null</span> : String(cell)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {totalPages > 1 && (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '6px', borderTop: '1px solid #333', fontSize: '11px', color: '#888' }}>
                    <button onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0}
                        style={{ background: 'none', border: '1px solid #444', color: '#aaa', padding: '2px 8px', borderRadius: '3px', cursor: 'pointer' }}>‹</button>
                    <span>{page + 1} / {totalPages}</span>
                    <button onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))} disabled={page >= totalPages - 1}
                        style={{ background: 'none', border: '1px solid #444', color: '#aaa', padding: '2px 8px', borderRadius: '3px', cursor: 'pointer' }}>›</button>
                    <span style={{ marginLeft: '8px', color: '#555' }}>{data.rowCount} linhas · {data.elapsedMs}ms</span>
                </div>
            )}
        </div>
    );
}

// ─── Cohort Heatmap ───────────────────────────────────────────────────────────

const DEFAULT_HEATMAP_THRESHOLDS: HeatmapThreshold[] = [
    { value: 97, color: '#1b5e20' },
    { value: 93, color: '#2e7d32' },
    { value: 88, color: '#558b2f' },
    { value: 75, color: '#f9a825' },
    { value: 50, color: '#e65100' },
    { value: 35, color: '#c62828' },
    { value: 0,  color: '#4a0000' },
];

function heatColor(value: number, thresholds: HeatmapThreshold[]): string {
    for (const t of thresholds) {
        if (value >= t.value) return t.color;
    }
    return thresholds[thresholds.length - 1].color;
}

// Detecta se uma célula está na diagonal (posição atual da coorte)
// Cohort format esperado: YYYY-MM  |  Period: número inteiro (mês de vida)
function isCurrentPeriod(cohort: string, period: number): boolean {
    try {
        const m = cohort.match(/^(\d{4})-(\d{2})$/);
        if (!m) return false;
        const cohortDate = new Date(parseInt(m[1]), parseInt(m[2]) - 1, 1);
        const now = new Date();
        const monthDiff = (now.getFullYear() - cohortDate.getFullYear()) * 12
                        + (now.getMonth() - cohortDate.getMonth()) + 1;
        return monthDiff === period;
    } catch { return false; }
}

export function CohortHeatmapRenderer({ data, binding, config }: {
    data: DataFunctionResult;
    binding?: SemanticBinding;
    config?: WidgetConfig;
}): React.ReactElement {
    const thresholds = config?.thresholds ?? DEFAULT_HEATMAP_THRESHOLDS;

    const cohortCol = colIdx(data.columns, binding?.cohortKey ?? data.columns[0]);
    const periodCol = colIdx(data.columns, binding?.periodKey ?? data.columns[1]);
    const valueCol  = colIdx(data.columns, binding?.valueKey ?? binding?.yAxis ?? data.columns[2]);

    // Monta matriz: cohort → (period → value)
    const matrix = new Map<string, Map<number, number>>();
    const periodsSet = new Set<number>();

    for (const row of data.rows) {
        const cohort = String(row[cohortCol] ?? '').trim();
        const period = parseInt(String(row[periodCol] ?? ''), 10);
        const value  = numVal(row[valueCol]);
        if (!cohort || isNaN(period)) continue;
        if (!matrix.has(cohort)) matrix.set(cohort, new Map());
        matrix.get(cohort)!.set(period, value);
        periodsSet.add(period);
    }

    const cohorts = Array.from(matrix.keys()).sort();
    const periods = Array.from(periodsSet).sort((a, b) => a - b);

    if (cohorts.length === 0) {
        return (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#555', fontSize: '12px' }}>
                Sem dados. Esperado: colunas (cohortKey, periodKey, valueKey) em formato longo.
            </div>
        );
    }

    const LABEL_W = 68;
    const CELL_W  = 54;
    const CELL_H  = 22;

    const cellBase: React.CSSProperties = {
        height: `${CELL_H}px`,
        lineHeight: `${CELL_H}px`,
        fontSize: '10px',
        textAlign: 'center',
        padding: '0 3px',
        whiteSpace: 'nowrap',
        boxSizing: 'border-box',
        userSelect: 'none',
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
            {/* Scrollable table */}
            <div style={{ flex: 1, overflow: 'auto' }}>
                <table style={{ borderCollapse: 'collapse', tableLayout: 'fixed' }}>
                    <thead>
                        <tr>
                            <th style={{ ...cellBase, width: LABEL_W, minWidth: LABEL_W, background: '#141414', color: '#666', fontWeight: 600, position: 'sticky', left: 0, top: 0, zIndex: 3, borderBottom: '1px solid #333', borderRight: '1px solid #333' }}>
                                Safra
                            </th>
                            {periods.map(p => (
                                <th key={p} style={{ ...cellBase, width: CELL_W, minWidth: CELL_W, background: '#141414', color: '#888', fontWeight: 600, position: 'sticky', top: 0, zIndex: 2, borderBottom: '1px solid #333' }}>
                                    M{p}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {cohorts.map(cohort => {
                            const rowData = matrix.get(cohort)!;
                            return (
                                <tr key={cohort}>
                                    <td style={{ ...cellBase, width: LABEL_W, minWidth: LABEL_W, background: '#1e1e1e', color: '#ccc', fontWeight: 600, position: 'sticky', left: 0, zIndex: 1, borderRight: '1px solid #333' }}>
                                        {cohort}
                                    </td>
                                    {periods.map(period => {
                                        const val = rowData.get(period);
                                        const defined = val !== undefined;
                                        const current = defined && isCurrentPeriod(cohort, period);
                                        const bg = defined ? heatColor(val!, thresholds) : 'transparent';
                                        return (
                                            <td
                                                key={period}
                                                title={defined ? `${cohort} M${period}: ${val!.toFixed(2)}%` : undefined}
                                                style={{
                                                    ...cellBase,
                                                    width: CELL_W,
                                                    background: bg,
                                                    color: defined ? '#fff' : 'transparent',
                                                    fontWeight: current ? 700 : 400,
                                                    border: current ? '2px solid #fff' : '1px solid #2a2a2a',
                                                    fontSize: current ? '10.5px' : '10px',
                                                }}
                                            >
                                                {defined ? val!.toFixed(2) + '%' : ''}
                                            </td>
                                        );
                                    })}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* Legenda */}
            <div style={{ display: 'flex', gap: '6px', padding: '5px 4px', alignItems: 'center', flexWrap: 'wrap', borderTop: '1px solid #2a2a2a', flexShrink: 0 }}>
                <span style={{ color: '#555', fontSize: '9px' }}>Legenda:</span>
                {thresholds.map((t, i) => {
                    const prev = thresholds[i - 1];
                    const label = i === 0
                        ? `≥ ${t.value}%`
                        : prev
                            ? `${t.value}–${prev.value - 1}%`
                            : `< ${t.value}%`;
                    return (
                        <span key={t.value} style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '9px', color: '#aaa' }}>
                            <span style={{ display: 'inline-block', width: '10px', height: '10px', background: t.color, borderRadius: '2px', flexShrink: 0 }} />
                            {label}
                        </span>
                    );
                })}
                <span style={{ marginLeft: '4px', fontSize: '9px', color: '#555' }}>□ posição atual (diagonal)</span>
            </div>
        </div>
    );
}

// ─── Dispatcher ───────────────────────────────────────────────────────────────
export function ArtifactRenderer({ widget, data }: {
    widget: DashboardWidget;
    data: DataFunctionResult;
}): React.ReactElement {
    const b = widget.semanticBindingJson;
    const c = widget.configJson;

    const widgetType = widget.widgetType.replace(/-/g, '_');
    switch (widgetType) {
        case 'bar_chart':       return <BarChartRenderer data={data} binding={b} config={c} />;
        case 'line_chart':      return <LineChartRenderer data={data} binding={b} config={c} />;
        case 'pie_chart':       return <PieChartRenderer data={data} binding={b} config={c} />;
        case 'kpi_card':        return <KpiCardRenderer data={data} binding={b} config={c} />;
        case 'table':           return <TableRenderer data={data} />;
        case 'cohort_heatmap':  return <CohortHeatmapRenderer data={data} binding={b} config={c} />;
        default:
            return (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#555', fontSize: '12px' }}>
                    Tipo não suportado: {widget.widgetType}
                </div>
            );
    }
}
