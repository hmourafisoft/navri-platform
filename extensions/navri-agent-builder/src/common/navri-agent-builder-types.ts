// ─── Deployment & Config ────────────────────────────────────────────────────

export type DeploymentMode = 'local_only' | 'control_plane_enabled';
export type TelemetryMode = 'offline_grace' | 'license_only' | 'managed_service' | 'full_managed';

export interface NavriConfig {
    deploymentMode: DeploymentMode;
    controlPlane: {
        enabled: boolean;
        baseUrl: string;
        licenseKey: string;
    };
    localApi: {
        baseUrl: string;
    };
    llm: {
        defaultProvider: string;
        providers: LLMProviderConfig[];
    };
    telemetry: {
        mode: TelemetryMode;
        gracePeriodDays: number;
    };
}

export interface LLMProviderConfig {
    id: string;
    type: 'claude' | 'azure_openai' | 'openai' | 'gemini' | 'ollama' | 'mock';
    displayName: string;
    apiKey?: string;
    endpoint?: string;
    model?: string;
}

// ─── Agent Definition ────────────────────────────────────────────────────────

export type AgentStatus = 'draft' | 'pending_approval' | 'approved' | 'published';

export interface NavriAgentDefinition {
    id: string;
    name: string;
    description: string;
    objective: string;
    businessDomain: string;
    templateId?: string;
    skills: string[];
    mcps: string[];
    dataProducts: string[];
    workflow: WorkflowRule[];
    status: AgentStatus;
    llmProvider?: string;
    createdAt: string;
    updatedAt: string;
}

// ─── Workflow ────────────────────────────────────────────────────────────────

export interface WorkflowCondition {
    eventType: string;
    parameter?: string;
}

export interface WorkflowAction {
    skillId: string;
    label: string;
    parameters: Record<string, string>;
}

export interface WorkflowRule {
    id: string;
    condition: WorkflowCondition;
    action: WorkflowAction;
}

// ─── Catalog Types ───────────────────────────────────────────────────────────

export type SkillType = 'query' | 'analysis' | 'transform' | 'report' | 'discovery' | 'alert' | 'notification';

export interface NavriSkillCatalogItem {
    id: string;
    name: string;
    description: string;
    type: SkillType;
    inputs: string[];
    outputs: string[];
    mcpsRequired: string[];
}

export type MCPStatus = 'connected' | 'disconnected' | 'simulated';

export interface NavriMCPCatalogItem {
    id: string;
    name: string;
    description: string;
    endpoint: string;
    status: MCPStatus;
    capabilities: string[];
}

export interface NavriTemplate {
    id: string;
    name: string;
    description: string;
    objective: string;
    domain: string;
    skills: string[];
    mcps: string[];
    dataProducts: string[];
    workflowExample?: WorkflowRule[];
}

export interface NavriBusinessDomain {
    id: string;
    name: string;
    description: string;
    icon: string;
    dataProducts: string[];
}

export interface NavriDataProduct {
    id: string;
    name: string;
    description: string;
    domain: string;
    tables: string[];
    owner: string;
    sla: string;
}

export interface NavriLocalCatalog {
    skills: NavriSkillCatalogItem[];
    mcps: NavriMCPCatalogItem[];
    templates: NavriTemplate[];
    domains: NavriBusinessDomain[];
    dataProducts: NavriDataProduct[];
}

// ─── Workflow Definitions ────────────────────────────────────────────────────

export interface WorkflowEventDef {
    id: string;
    label: string;
    domain?: string;
    hasParam?: boolean;
    paramLabel?: string;
    paramUnit?: string;
}

export interface WorkflowActionDef {
    id: string;
    label: string;
    skillId: string;
}

// ─── Telemetry ───────────────────────────────────────────────────────────────

export interface NavriTelemetryEvent {
    type: string;
    agentId?: string;
    skillId?: string;
    timestamp: string;
    metadata?: Record<string, unknown>;
}
