// @ts-check
const { performance } = require('perf_hooks');
const startupLog = (milestone) => console.debug(`Backend main: ${milestone} [${(performance.now() / 1000).toFixed(3)} s since backend process start]`);
startupLog('entry point loaded');
const { BackendApplicationConfigProvider } = require('@theia/core/lib/node/backend-application-config-provider');
const main = require('@theia/core/lib/node/main');

BackendApplicationConfigProvider.set({
    "singleInstance": true,
    "frontendConnectionTimeout": -1,
    "configurationFolder": ".theia-ide",
    "startupTimeout": -1,
    "resolveSystemPlugins": false
});

globalThis.extensionInfo = [
    {
        "name": "@theia/electron",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/core",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/variable-resolver",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/editor",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/filesystem",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/workspace",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/markers",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/outline-view",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/monaco",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/output",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-core",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-anthropic",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/process",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/file-search",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-chat",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/navigator",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/editor-preview",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/userstorage",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/preferences",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-chat-ui",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-claude-code",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-code-completion",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-openai",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-codex",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-copilot",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-core-ui",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-editor",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-google",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-history",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-huggingface",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-mcp",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/terminal",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-terminal",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/console",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/terminal-manager",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/task",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/test",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/debug",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/scm",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/search-in-workspace",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-ide",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-llamafile",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-mcp-server",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-mcp-ui",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-ollama",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/scanoss",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-scanoss",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/ai-vercel-ai",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/bulk-edit",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/callhierarchy",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/collaboration",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/remote",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/dev-container",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/external-terminal",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/keymaps",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/mini-browser",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/preview",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/getting-started",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/memory-inspector",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/messages",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/metrics",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/notebook",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/timeline",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/typehierarchy",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/plugin-ext",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/plugin-dev",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/plugin-ext-vscode",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/property-view",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/remote-wsl",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/secondary-window",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/toolbar",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "@theia/vsx-registry",
        "version": "1.72.0-next.20+60dd3f3d5"
    },
    {
        "name": "theia-ide-launcher-ext",
        "version": "1.71.100"
    },
    {
        "name": "theia-ide-product-ext",
        "version": "1.71.100"
    },
    {
        "name": "theia-ide-updater-ext",
        "version": "1.71.100"
    },
    {
        "name": "navri-agentic-panel",
        "version": "0.1.0"
    },
    {
        "name": "navri-agent-builder",
        "version": "0.1.0"
    },
    {
        "name": "navri-dashboard-studio",
        "version": "0.1.0"
    }
];

const serverModule = require('./server');
const serverAddress = main.start(serverModule());

serverAddress.then((addressInfo) => {
    if (process && process.send && addressInfo) {
        process.send(addressInfo);
    }
});

globalThis.serverAddress = serverAddress;
