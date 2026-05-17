export interface NavriAgent {
    id: string;
    name: string;
    description: string;
    status: 'active' | 'idle' | 'error';
    skills: string[];
}

export interface NavriSkill {
    id: string;
    name: string;
    description: string;
    type: 'query' | 'analysis' | 'transform' | 'report' | 'discovery';
}

export interface NavriMCP {
    id: string;
    name: string;
    endpoint: string;
    status: 'connected' | 'disconnected' | 'error';
    protocol: string;
}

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

export interface DiscoveryResult {
    datasets: number;
    tables: number;
    columns: number;
    message: string;
}
