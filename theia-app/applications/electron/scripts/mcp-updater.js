/**
 * CVP Agent Studio — MCP Updater
 *
 * Runs at startup (before Theia loads) and syncs MCP server.js files
 * from the CVP Sentinela backend API to the local machine.
 *
 * Flow:
 *  1. Read API base URL from user-data/settings.json (ai.mcp.apiBaseUrl)
 *  2. Fetch GET /api/mcps/ativos — list of active MCPs with version/checksum
 *  3. For each MCP that has an artefato:
 *     a. Compute local file path: %APPDATA%/cvp-agenthub/mcps/<codMcp>/server.js
 *     b. Compare stored checksum (checksum.txt) with remote checksum
 *     c. If different (or missing): download the new server.js and save it
 *  4. Update settings.json MCP args to point at the local paths
 */

const fs   = require('fs');
const path = require('path');
const os   = require('os');
const http = require('http');
const https = require('https');

const SETTINGS_PATH = path.resolve(
    __dirname, '..', 'data', 'user-data', 'settings.json'
);

const MCP_STORE_DIR = path.join(
    os.homedir(), 'AppData', 'Roaming', 'cvp-agenthub', 'mcps'
);

/** Read a URL as a Buffer (supports http and https). */
function fetchBuffer(url) {
    return new Promise((resolve, reject) => {
        const client = url.startsWith('https') ? https : http;
        client.get(url, (res) => {
            if (res.statusCode !== 200) {
                reject(new Error(`HTTP ${res.statusCode} for ${url}`));
                res.resume();
                return;
            }
            const chunks = [];
            res.on('data', c => chunks.push(c));
            res.on('end', () => resolve(Buffer.concat(chunks)));
            res.on('error', reject);
        }).on('error', reject);
    });
}

/** Read a URL as parsed JSON. */
async function fetchJson(url) {
    const buf = await fetchBuffer(url);
    return JSON.parse(buf.toString('utf8'));
}

/** Compute SHA-256 hex digest of a Buffer — matches backend SHA256.HashData. */
async function sha256Hex(buf) {
    const crypto = require('crypto');
    return crypto.createHash('sha256').update(buf).digest('hex');
}

async function runMcpUpdater() {
    // ── 1. Load settings ──────────────────────────────────────────────────────
    if (!fs.existsSync(SETTINGS_PATH)) {
        console.log('[mcp-updater] settings.json not found, skipping.');
        return;
    }

    let settings;
    try {
        settings = JSON.parse(fs.readFileSync(SETTINGS_PATH, 'utf8'));
    } catch (e) {
        console.warn('[mcp-updater] Failed to parse settings.json:', e.message);
        return;
    }

    const apiBaseUrl = settings['ai.mcp.apiBaseUrl'];
    if (!apiBaseUrl) {
        // Key not set — updater is disabled
        return;
    }

    console.log(`[mcp-updater] Checking MCP updates from ${apiBaseUrl} ...`);

    // ── 2. Fetch active MCPs ──────────────────────────────────────────────────
    let mcps;
    try {
        const response = await fetchJson(`${apiBaseUrl}/api/mcps/ativos`);
        mcps = response.entidade || response.Entidade || [];
    } catch (e) {
        console.warn('[mcp-updater] Could not reach backend API:', e.message);
        return;
    }

    if (!Array.isArray(mcps) || mcps.length === 0) {
        console.log('[mcp-updater] No active MCPs returned.');
        return;
    }

    let updatedCount = 0;

    for (const mcp of mcps) {
        const cod     = mcp.codMcp || mcp.CodMcp;
        const version = mcp.nomVersaoMcp || mcp.NomVersaoMcp;

        if (!cod) continue;

        const localDir       = path.join(MCP_STORE_DIR, cod);
        const localScript    = path.join(localDir, 'server.js');
        const localChecksum  = path.join(localDir, 'checksum.txt');

        // ── 3a. Fetch remote artefato info (no binary) ────────────────────────
        let remoteInfo;
        try {
            const infoResp = await fetchJson(`${apiBaseUrl}/api/mcps/${mcp.idMcp || mcp.IdMcp}/artefato/info`);
            remoteInfo = infoResp.entidade || infoResp.Entidade;
        } catch (e) {
            console.warn(`[mcp-updater] Could not fetch info for MCP ${cod}:`, e.message);
            continue;
        }

        if (!remoteInfo || !remoteInfo.temArtefato && !remoteInfo.TemArtefato) {
            // No artefato stored in the backend yet
            continue;
        }

        const remoteChecksum = remoteInfo.txtChecksumMcp || remoteInfo.TxtChecksumMcp || '';

        // ── 3b. Compare with local checksum ───────────────────────────────────
        let localChecksumValue = '';
        if (fs.existsSync(localChecksum)) {
            localChecksumValue = fs.readFileSync(localChecksum, 'utf8').trim();
        }

        if (localChecksumValue === remoteChecksum && remoteChecksum !== '') {
            console.log(`[mcp-updater] ${cod} @ ${version} — up to date`);
            continue;
        }

        // ── 3c. Download updated server.js ────────────────────────────────────
        console.log(`[mcp-updater] Downloading ${cod} @ ${version} ...`);
        let content;
        try {
            content = await fetchBuffer(`${apiBaseUrl}/api/mcps/${mcp.idMcp || mcp.IdMcp}/artefato/download`);
        } catch (e) {
            console.warn(`[mcp-updater] Download failed for ${cod}:`, e.message);
            continue;
        }

        // Verify integrity
        const downloadedChecksum = await sha256Hex(content);
        if (remoteChecksum && downloadedChecksum !== remoteChecksum) {
            console.warn(`[mcp-updater] Checksum mismatch for ${cod} — skipping`);
            continue;
        }

        fs.mkdirSync(localDir, { recursive: true });
        fs.writeFileSync(localScript, content);
        fs.writeFileSync(localChecksum, downloadedChecksum);
        console.log(`[mcp-updater] ${cod} updated to ${version}`);
        updatedCount++;

        // ── 4. Update settings.json MCP args to use local path ─────────────
        const mcpServerKey = `ai.mcp.servers`;
        const servers = settings[mcpServerKey] || {};

        if (servers[cod]) {
            servers[cod].args = [localScript];
            console.log(`[mcp-updater] Updated settings.json args for ${cod}`);
        }
    }

    if (updatedCount > 0) {
        settings['ai.mcp.servers'] = settings['ai.mcp.servers'] || {};
        try {
            fs.writeFileSync(SETTINGS_PATH, JSON.stringify(settings, null, 2), 'utf8');
            console.log(`[mcp-updater] settings.json saved (${updatedCount} MCPs updated)`);
        } catch (e) {
            console.warn('[mcp-updater] Failed to save settings.json:', e.message);
        }
    } else {
        console.log('[mcp-updater] All MCPs are up to date.');
    }
}

module.exports = { runMcpUpdater };
