/**
 * Interface desacoplada para o Navri Control Plane.
 *
 * No MVP (local_only): LocalNavriControlPlaneClient usa catálogo local.
 * No futuro (control_plane_enabled): HttpNavriControlPlaneClient
 * consumirá o SaaS externo — sem alterar nenhum outro código.
 */

import {
    NavriSkillCatalogItem,
    NavriMCPCatalogItem,
    NavriTemplate,
    NavriBusinessDomain,
    NavriDataProduct,
    NavriTelemetryEvent,
    NavriLocalCatalog,
} from './navri-agent-builder-types';

export interface LicenseStatus {
    valid: boolean;
    type: 'development' | 'enterprise' | 'trial' | 'offline';
    expiresAt?: string;
    seats?: number;
    message: string;
}

export interface HeartbeatResult {
    accepted: boolean;
    nextHeartbeatIn: number;
    message: string;
}

export interface INavriControlPlaneClient {
    getSkills(): Promise<NavriSkillCatalogItem[]>;
    getMcps(): Promise<NavriMCPCatalogItem[]>;
    getTemplates(): Promise<NavriTemplate[]>;
    getBusinessDomains(): Promise<NavriBusinessDomain[]>;
    getDataProducts(): Promise<NavriDataProduct[]>;
    validateLicense(): Promise<LicenseStatus>;
    sendHeartbeat(): Promise<HeartbeatResult>;
    sendTelemetryEvent(event: NavriTelemetryEvent): Promise<void>;
}

// ─── LocalNavriControlPlaneClient ────────────────────────────────────────────
// Serve o catálogo local. Não faz chamadas externas.
// Usado quando deploymentMode = 'local_only'.

export class LocalNavriControlPlaneClient implements INavriControlPlaneClient {

    constructor(private readonly catalog: NavriLocalCatalog) {}

    async getSkills(): Promise<NavriSkillCatalogItem[]> {
        return this.catalog.skills;
    }

    async getMcps(): Promise<NavriMCPCatalogItem[]> {
        return this.catalog.mcps;
    }

    async getTemplates(): Promise<NavriTemplate[]> {
        return this.catalog.templates;
    }

    async getBusinessDomains(): Promise<NavriBusinessDomain[]> {
        return this.catalog.domains;
    }

    async getDataProducts(): Promise<NavriDataProduct[]> {
        return this.catalog.dataProducts;
    }

    async validateLicense(): Promise<LicenseStatus> {
        return {
            valid: true,
            type: 'development',
            message: 'Modo local – sem validação de licença externa',
        };
    }

    async sendHeartbeat(): Promise<HeartbeatResult> {
        return {
            accepted: false,
            nextHeartbeatIn: 0,
            message: 'Modo local – heartbeat não enviado',
        };
    }

    async sendTelemetryEvent(_event: NavriTelemetryEvent): Promise<void> {
        // No local_only mode, telemetry is not sent externally.
    }
}

// ─── HttpNavriControlPlaneClient ─────────────────────────────────────────────
// Fase 2: consumirá o Navri Control Plane SaaS.
// NÃO implementado no MVP — interface preparada para expansão.

export class HttpNavriControlPlaneClient implements INavriControlPlaneClient {

    constructor(
        private readonly baseUrl: string,
        private readonly licenseKey: string
    ) {}

    private async get<T>(path: string): Promise<T> {
        const res = await fetch(`${this.baseUrl}${path}`, {
            headers: { 'X-License-Key': this.licenseKey }
        });
        if (!res.ok) throw new Error(`Control Plane error: ${res.status}`);
        return res.json() as Promise<T>;
    }

    async getSkills(): Promise<NavriSkillCatalogItem[]> {
        return this.get<NavriSkillCatalogItem[]>('/v1/skills');
    }

    async getMcps(): Promise<NavriMCPCatalogItem[]> {
        return this.get<NavriMCPCatalogItem[]>('/v1/mcps');
    }

    async getTemplates(): Promise<NavriTemplate[]> {
        return this.get<NavriTemplate[]>('/v1/templates');
    }

    async getBusinessDomains(): Promise<NavriBusinessDomain[]> {
        return this.get<NavriBusinessDomain[]>('/v1/business-domains');
    }

    async getDataProducts(): Promise<NavriDataProduct[]> {
        return this.get<NavriDataProduct[]>('/v1/data-products');
    }

    async validateLicense(): Promise<LicenseStatus> {
        return this.get<LicenseStatus>('/v1/license/validate');
    }

    async sendHeartbeat(): Promise<HeartbeatResult> {
        const res = await fetch(`${this.baseUrl}/v1/heartbeat`, {
            method: 'POST',
            headers: { 'X-License-Key': this.licenseKey }
        });
        return res.json() as Promise<HeartbeatResult>;
    }

    async sendTelemetryEvent(event: NavriTelemetryEvent): Promise<void> {
        await fetch(`${this.baseUrl}/v1/telemetry`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-License-Key': this.licenseKey },
            body: JSON.stringify(event),
        });
    }
}
