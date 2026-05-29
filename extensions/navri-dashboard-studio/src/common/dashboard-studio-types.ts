// ─── Dashboard Studio — TypeScript Types ─────────────────────────────────────
// Espelha os modelos do backend (.NET) para type-safety no frontend.

export type WidgetType = 'bar_chart' | 'line_chart' | 'pie_chart' | 'kpi_card' | 'table' | 'filter' | 'cohort_heatmap';
export type DashboardStatus = 'draft' | 'published' | 'archived';

export interface DashboardDefinition {
    id: string;
    title: string;
    description?: string;
    status: DashboardStatus;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    version: number;
    layoutJson?: DashboardLayout;
    tags?: string;
    widgets?: DashboardWidget[];
}

export interface DashboardLayout {
    columns?: number;
    rowHeight?: number;
}

export interface DashboardWidget {
    id: string;
    dashboardId: string;
    title: string;
    widgetType: WidgetType;
    dataFunctionKey: string;
    semanticBindingJson?: SemanticBinding;
    configJson?: WidgetConfig;
    positionJson?: WidgetPosition;
    sortOrder: number;
}

export interface SemanticBinding {
    xAxis?: string;
    yAxis?: string;
    value?: string;
    label?: string;
    series?: string;
    color?: string;
    // cohort_heatmap
    cohortKey?: string;   // coluna = safra/coorte (eixo das linhas)
    periodKey?: string;   // coluna = mês de vida (eixo das colunas)
    valueKey?: string;    // coluna = valor numérico da célula
}

export interface HeatmapThreshold {
    value: number;
    color: string;
}

export interface WidgetConfig {
    colors?: string[];
    showLegend?: boolean;
    showGrid?: boolean;
    unit?: string;
    prefix?: string;
    format?: 'number' | 'currency' | 'percent';
    thresholds?: HeatmapThreshold[];  // escala de cores para cohort_heatmap
}

export interface WidgetPosition {
    col: number;
    row: number;
    w: number;
    h: number;
}

export interface DashboardDataFunction {
    id: string;
    functionKey: string;
    title: string;
    description?: string;
    sqlQuery: string;
    targetServer: string;
    targetDatabase: string;
    outputContractJson?: OutputContract;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
}

export interface OutputContract {
    columns: Array<{
        name: string;
        type: 'string' | 'number' | 'date' | 'boolean';
        displayName?: string;
    }>;
}

export interface DashboardDataProduct {
    id: string;
    productKey: string;
    displayName: string;
    description?: string;
    sourceServer: string;
    sourceDatabase: string;
    sourceSchema: string;
    objectName: string;
    columnsMetaJson?: ColumnMeta[];
    isActive: boolean;
    createdAt: string;
}

export interface ColumnMeta {
    name: string;
    type: string;
    displayName?: string;
    nullable?: boolean;
}

export interface DashboardVersion {
    id: string;
    dashboardId: string;
    versionNumber: number;
    snapshotJson: DashboardDefinition;
    createdAt: string;
    createdBy: string;
    changeNote?: string;
}

export interface DataFunctionResult {
    columns: string[];
    rows: (string | number | null)[][];
    rowCount: number;
    elapsedMs: number;
    error?: string;
}

export interface ApiResponse<T> {
    data: T;
    message?: string;
}

export interface PagedResponse<T> {
    data: T[];
    total: number;
    page: number;
    pageSize: number;
}

// ─── Request shapes ───────────────────────────────────────────────────────────

export interface CreateDashboardRequest {
    title: string;
    description?: string;
    tags?: string;
    layoutJson?: DashboardLayout;
}

export interface UpdateDashboardRequest {
    title?: string;
    description?: string;
    tags?: string;
    layoutJson?: DashboardLayout;
}

export interface CreateWidgetRequest {
    title: string;
    widgetType: WidgetType;
    dataFunctionKey: string;
    semanticBindingJson?: SemanticBinding;
    configJson?: WidgetConfig;
    positionJson?: WidgetPosition;
    sortOrder?: number;
}

export interface CreateDataFunctionRequest {
    functionKey: string;
    title: string;
    description?: string;
    sqlQuery: string;
    targetServer: string;
    targetDatabase: string;
    outputContractJson?: OutputContract;
}

export interface PreviewQueryRequest {
    sql: string;
    targetServer: string;
    targetDatabase: string;
}

// ─── UI-only state types ──────────────────────────────────────────────────────

export interface WidgetWithData {
    widget: DashboardWidget;
    data: DataFunctionResult | null;
    loading: boolean;
    error?: string;
}
