import { injectable } from '@theia/core/shared/inversify';
import {
    DashboardDefinition, DashboardWidget, DashboardDataFunction,
    DashboardDataProduct, DashboardVersion, DataFunctionResult,
    PagedResponse, ApiResponse,
    CreateDashboardRequest, UpdateDashboardRequest,
    CreateWidgetRequest, CreateDataFunctionRequest, PreviewQueryRequest
} from '../../common/dashboard-studio-types';

const DEFAULT_BASE = 'http://servicosstdev.caixavidaeprevidencia.intranet/api/dashboard-studio';
function getBase(): string {
    try { return localStorage.getItem('ds-api-url') || DEFAULT_BASE; } catch { return DEFAULT_BASE; }
}
const HEADERS: Record<string, string> = {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer dev-token'
};

@injectable()
export class DashboardStudioApiService {

    apiOnline = false;

    private async request<T>(method: string, path: string, body?: unknown): Promise<T> {
        const res = await fetch(`${getBase()}${path}`, {
            method,
            headers: HEADERS,
            body: body !== undefined ? JSON.stringify(body) : undefined,
            signal: AbortSignal.timeout ? AbortSignal.timeout(30000) : undefined
        });
        if (!res.ok) {
            const err = await res.json().catch(() => ({ error: res.statusText })) as any;
            throw new Error(err?.error || `${method} ${path} → ${res.status}`);
        }
        const payload = await res.json();
        // Handle { data: T }, { entidade: T } wrapper formats and raw T responses
        if (payload !== null && payload !== undefined && typeof payload === 'object') {
            if ('data' in payload) return (payload as ApiResponse<T>).data;
            if ('entidade' in payload) return (payload as any).entidade as T;
        }
        return payload as T;
    }

    async checkHealth(): Promise<boolean> {
        try {
            await fetch(`${getBase()}/dashboards?pageSize=1`, { headers: HEADERS, signal: AbortSignal.timeout ? AbortSignal.timeout(4000) : undefined });
            this.apiOnline = true;
            return true;
        } catch {
            this.apiOnline = false;
            return false;
        }
    }

    // ─── Dashboards ───────────────────────────────────────────────────────────

    async listDashboards(status?: string, search?: string, page = 1, pageSize = 50): Promise<PagedResponse<DashboardDefinition>> {
        const p = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
        if (status) p.set('status', status);
        if (search) p.set('search', search);
        return this.request<PagedResponse<DashboardDefinition>>('GET', `/dashboards?${p}`);
    }

    async getDashboard(id: string): Promise<DashboardDefinition> {
        return this.request<DashboardDefinition>('GET', `/dashboards/${id}`);
    }

    async createDashboard(req: CreateDashboardRequest): Promise<DashboardDefinition> {
        return this.request<DashboardDefinition>('POST', '/dashboards', req);
    }

    async updateDashboard(id: string, req: UpdateDashboardRequest): Promise<DashboardDefinition> {
        return this.request<DashboardDefinition>('PUT', `/dashboards/${id}`, req);
    }

    async publishDashboard(id: string): Promise<DashboardDefinition> {
        return this.request<DashboardDefinition>('POST', `/dashboards/${id}/publish`);
    }

    async archiveDashboard(id: string): Promise<DashboardDefinition> {
        return this.request<DashboardDefinition>('POST', `/dashboards/${id}/archive`);
    }

    async duplicateDashboard(id: string): Promise<DashboardDefinition> {
        return this.request<DashboardDefinition>('POST', `/dashboards/${id}/duplicate`);
    }

    async getDashboardVersions(id: string): Promise<DashboardVersion[]> {
        return this.request<DashboardVersion[]>('GET', `/dashboards/${id}/versions`);
    }

    // ─── Widgets ──────────────────────────────────────────────────────────────

    async listWidgets(dashboardId: string): Promise<DashboardWidget[]> {
        return this.request<DashboardWidget[]>('GET', `/dashboards/${dashboardId}/widgets`);
    }

    async createWidget(dashboardId: string, req: CreateWidgetRequest): Promise<DashboardWidget> {
        return this.request<DashboardWidget>('POST', `/dashboards/${dashboardId}/widgets`, {
            ...req,
            widgetType: (req.widgetType as string).replace(/_/g, '-'),
            semanticBindingJson: req.semanticBindingJson ? JSON.stringify(req.semanticBindingJson) : null,
            configJson: req.configJson ? JSON.stringify(req.configJson) : null,
            positionJson: req.positionJson ? JSON.stringify(req.positionJson) : null,
        });
    }

    async updateWidget(dashboardId: string, widgetId: string, req: Partial<CreateWidgetRequest>): Promise<DashboardWidget> {
        return this.request<DashboardWidget>('PUT', `/dashboards/${dashboardId}/widgets/${widgetId}`, {
            ...req,
            widgetType: req.widgetType ? (req.widgetType as string).replace(/_/g, '-') : undefined,
            semanticBindingJson: req.semanticBindingJson ? JSON.stringify(req.semanticBindingJson) : null,
            configJson: req.configJson ? JSON.stringify(req.configJson) : null,
            positionJson: req.positionJson ? JSON.stringify(req.positionJson) : null,
        });
    }

    async deleteWidget(dashboardId: string, widgetId: string): Promise<void> {
        await this.request<void>('DELETE', `/dashboards/${dashboardId}/widgets/${widgetId}`);
    }

    async reorderWidgets(dashboardId: string, order: Array<{ id: string; sortOrder: number }>): Promise<void> {
        await this.request<void>('PUT', `/dashboards/${dashboardId}/widgets/reorder`, order);
    }

    // ─── Data Functions ───────────────────────────────────────────────────────

    async listDataFunctions(): Promise<DashboardDataFunction[]> {
        return this.request<DashboardDataFunction[]>('GET', '/data-functions');
    }

    async getDataFunction(key: string): Promise<DashboardDataFunction> {
        return this.request<DashboardDataFunction>('GET', `/data-functions/${key}`);
    }

    async createDataFunction(req: CreateDataFunctionRequest): Promise<DashboardDataFunction> {
        return this.request<DashboardDataFunction>('POST', '/data-functions', req);
    }

    async updateDataFunction(key: string, req: Partial<CreateDataFunctionRequest>): Promise<DashboardDataFunction> {
        return this.request<DashboardDataFunction>('PUT', `/data-functions/${key}`, req);
    }

    async executeDataFunction(key: string): Promise<DataFunctionResult> {
        return this.request<DataFunctionResult>('POST', `/data-functions/${key}/execute`);
    }

    async previewQuery(req: PreviewQueryRequest): Promise<DataFunctionResult> {
        return this.request<DataFunctionResult>('POST', '/data-functions/preview', req);
    }

    // ─── Data Products ────────────────────────────────────────────────────────

    async listDataProducts(): Promise<DashboardDataProduct[]> {
        return this.request<DashboardDataProduct[]>('GET', '/data-products');
    }

    async getDataProduct(key: string): Promise<DashboardDataProduct> {
        return this.request<DashboardDataProduct>('GET', `/data-products/${key}`);
    }

    async refreshDataProductColumns(key: string): Promise<DashboardDataProduct> {
        return this.request<DashboardDataProduct>('POST', `/data-products/${key}/refresh-columns`);
    }

    async createDataProductView(key: string): Promise<DashboardDataProduct> {
        return this.request<DashboardDataProduct>('POST', '/data-products/create-view', { productKey: key });
    }

    async deleteDataFunction(key: string): Promise<void> {
        await this.request<void>('DELETE', `/data-functions/${key}`);
    }
}
