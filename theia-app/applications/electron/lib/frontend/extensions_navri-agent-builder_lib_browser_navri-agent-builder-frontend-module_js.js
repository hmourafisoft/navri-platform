"use strict";
(self["webpackChunktheia_ide_electron_app"] = self["webpackChunktheia_ide_electron_app"] || []).push([["extensions_navri-agent-builder_lib_browser_navri-agent-builder-frontend-module_js"],{

/***/ "../../node_modules/css-loader/dist/cjs.js!../../../extensions/navri-agent-builder/src/browser/style/navri-agent-builder.css"
/*!***********************************************************************************************************************************!*\
  !*** ../../node_modules/css-loader/dist/cjs.js!../../../extensions/navri-agent-builder/src/browser/style/navri-agent-builder.css ***!
  \***********************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _theia_app_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../theia-app/node_modules/css-loader/dist/runtime/sourceMaps.js */ "../../node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _theia_app_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_theia_app_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _theia_app_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../theia-app/node_modules/css-loader/dist/runtime/api.js */ "../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _theia_app_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_theia_app_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _theia_app_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_theia_app_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `/* ─── Builder Icon ─────────────────────────────────────────────────────────── */
.navri-builder-icon::before {
    content: '⬡';
    font-size: 15px;
    font-style: normal;
}

/* ─── Root ─────────────────────────────────────────────────────────────────── */
.navri-builder-container {
    height: 100%;
    overflow: hidden;
}

.navri-builder-panel,
.navri-form-panel {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: var(--theia-sideBar-background, #1e1e1e);
    color: var(--theia-foreground, #cccccc);
    font-size: 12px;
    font-family: var(--theia-font-family, 'Segoe UI', sans-serif);
    overflow: hidden;
}

/* ─── Builder Header ───────────────────────────────────────────────────────── */
.navri-builder-header {
    display: flex;
    align-items: center;
    padding: 12px 12px 10px;
    border-bottom: 1px solid var(--theia-panel-border, #333);
    background: linear-gradient(135deg, #0f1923 0%, #1a2332 100%);
    gap: 8px;
    flex-shrink: 0;
}

.navri-builder-logo {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1;
}

.navri-builder-logo-mark {
    font-size: 22px;
    color: #4fc3f7;
    line-height: 1;
}

.navri-builder-title {
    font-size: 13px;
    font-weight: 700;
    color: #e8f4fd;
}

.navri-builder-subtitle {
    font-size: 9px;
    color: #78909c;
    letter-spacing: 0.8px;
    text-transform: uppercase;
}

/* ─── Mode Badge ───────────────────────────────────────────────────────────── */
.navri-mode-badge {
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 4px 12px;
    font-size: 10px;
    color: #78909c;
    background: rgba(79, 195, 247, 0.06);
    border-bottom: 1px solid var(--theia-panel-border, #2a2a2a);
    flex-shrink: 0;
}

.navri-mode-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: #4fc3f7;
    flex-shrink: 0;
}

/* ─── Search ───────────────────────────────────────────────────────────────── */
.navri-search-bar {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 6px 10px;
    border-bottom: 1px solid var(--theia-panel-border, #2a2a2a);
    flex-shrink: 0;
}

.navri-search-icon {
    color: #666;
    font-size: 14px;
}

.navri-search-input {
    flex: 1;
    background: transparent;
    border: none;
    outline: none;
    color: var(--theia-foreground, #ccc);
    font-size: 12px;
}

.navri-search-input::placeholder {
    color: #555;
}

/* ─── Buttons ──────────────────────────────────────────────────────────────── */
.navri-btn-new {
    padding: 5px 10px;
    background: var(--theia-button-background, #0e639c);
    border: none;
    border-radius: 3px;
    color: #fff;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
}

.navri-btn-new:hover {
    background: var(--theia-button-hoverBackground, #1177bb);
}

.navri-btn {
    padding: 6px 12px;
    border: 1px solid var(--theia-button-secondaryBorder, #555);
    border-radius: 3px;
    background: var(--theia-button-secondaryBackground, #3a3a3a);
    color: var(--theia-button-secondaryForeground, #ccc);
    font-size: 12px;
    cursor: pointer;
}

.navri-btn:hover {
    background: #484848;
}

.navri-btn-primary {
    background: var(--theia-button-background, #0e639c);
    border-color: var(--theia-button-background, #0e639c);
    color: #fff;
}

.navri-btn-primary:hover {
    background: var(--theia-button-hoverBackground, #1177bb);
}

.navri-btn-accent {
    background: rgba(79, 195, 247, 0.15);
    border-color: rgba(79, 195, 247, 0.5);
    color: #4fc3f7;
}

.navri-btn-accent:hover {
    background: rgba(79, 195, 247, 0.25);
}

.navri-btn-outline {
    padding: 5px 10px;
    background: transparent;
    border: 1px solid var(--theia-panel-border, #444);
    border-radius: 3px;
    color: var(--theia-foreground, #ccc);
    font-size: 11px;
    cursor: pointer;
}

.navri-btn-outline:hover {
    border-color: #4fc3f7;
    color: #4fc3f7;
}

/* ─── Agent List ───────────────────────────────────────────────────────────── */
.navri-agent-list {
    flex: 1;
    overflow-y: auto;
    padding: 8px;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

/* ─── Agent Card ───────────────────────────────────────────────────────────── */
.navri-agent-card {
    background: var(--theia-editor-background, #252526);
    border: 1px solid var(--theia-panel-border, #333);
    border-radius: 6px;
    padding: 10px 12px;
    cursor: default;
    transition: border-color 0.15s;
}

.navri-agent-card:hover {
    border-color: #4fc3f7;
}

.navri-card-published { border-left: 3px solid #66bb6a; }
.navri-card-approved  { border-left: 3px solid #42a5f5; }
.navri-card-pending_approval { border-left: 3px solid #ffa726; }
.navri-card-draft     { border-left: 3px solid #616161; }

.navri-card-header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 6px;
}

.navri-card-domain-icon {
    font-size: 18px;
    line-height: 1;
}

.navri-card-meta {
    flex: 1;
    min-width: 0;
}

.navri-card-name {
    font-size: 13px;
    font-weight: 600;
    color: #e0e0e0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.navri-card-domain {
    font-size: 10px;
    color: #78909c;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.navri-card-desc {
    font-size: 11px;
    color: #90a4ae;
    margin-bottom: 8px;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.navri-card-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-bottom: 8px;
}

.navri-tag {
    font-size: 10px;
    padding: 2px 6px;
    border-radius: 3px;
}

.navri-tag-skill {
    background: rgba(66, 165, 245, 0.15);
    color: #64b5f6;
}

.navri-tag-data {
    background: rgba(102, 187, 106, 0.15);
    color: #81c784;
}

.navri-tag-more {
    background: rgba(255,255,255,0.06);
    color: #78909c;
}

.navri-card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.navri-card-updated {
    font-size: 10px;
    color: #546e7a;
}

.navri-card-actions {
    display: flex;
    gap: 4px;
}

.navri-icon-btn {
    width: 24px;
    height: 24px;
    background: transparent;
    border: 1px solid transparent;
    border-radius: 3px;
    color: #78909c;
    cursor: pointer;
    font-size: 13px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.navri-icon-btn:hover {
    background: rgba(255,255,255,0.06);
    border-color: #444;
    color: #ccc;
}

.navri-icon-btn-danger:hover {
    background: rgba(244, 67, 54, 0.12);
    border-color: #e57373;
    color: #e57373;
}

/* ─── Status Badges ────────────────────────────────────────────────────────── */
.navri-status-badge {
    font-size: 10px;
    padding: 2px 7px;
    border-radius: 10px;
    font-weight: 600;
    white-space: nowrap;
}

.status-draft     { background: rgba(97,97,97,0.25); color: #9e9e9e; }
.status-pending   { background: rgba(255,167,38,0.18); color: #ffa726; }
.status-approved  { background: rgba(66,165,245,0.18); color: #42a5f5; }
.status-published { background: rgba(102,187,106,0.18); color: #66bb6a; }

/* ─── Empty State ──────────────────────────────────────────────────────────── */
.navri-empty-state {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 32px 16px;
    text-align: center;
}

.navri-empty-icon {
    font-size: 40px;
    color: #2a3a4a;
}

.navri-empty-text {
    font-size: 13px;
    color: #546e7a;
    font-weight: 500;
}

.navri-empty-sub {
    font-size: 11px;
    color: #37474f;
}

/* ─── Form Topbar ──────────────────────────────────────────────────────────── */
.navri-form-topbar {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    border-bottom: 1px solid var(--theia-panel-border, #333);
    background: var(--theia-editor-background, #252526);
    flex-shrink: 0;
}

.navri-back-btn {
    background: transparent;
    border: none;
    color: #4fc3f7;
    font-size: 11px;
    cursor: pointer;
    padding: 3px 0;
    white-space: nowrap;
}

.navri-back-btn:hover { text-decoration: underline; }

.navri-form-title {
    flex: 1;
    font-size: 13px;
    font-weight: 600;
    margin: 0;
    color: #e0e0e0;
}

/* ─── Tab Navigation ───────────────────────────────────────────────────────── */
.navri-tab-nav {
    display: flex;
    overflow-x: auto;
    border-bottom: 1px solid var(--theia-panel-border, #333);
    background: var(--theia-editor-background, #252526);
    flex-shrink: 0;
}

.navri-tab-nav::-webkit-scrollbar { height: 2px; }
.navri-tab-nav::-webkit-scrollbar-thumb { background: #333; }

.navri-tab-btn {
    padding: 7px 12px;
    background: transparent;
    border: none;
    border-bottom: 2px solid transparent;
    color: #78909c;
    font-size: 11px;
    cursor: pointer;
    white-space: nowrap;
    transition: color 0.15s, border-color 0.15s;
}

.navri-tab-btn:hover { color: #b0bec5; }
.navri-tab-btn.active {
    color: #4fc3f7;
    border-bottom-color: #4fc3f7;
}

/* ─── Tab Content ──────────────────────────────────────────────────────────── */
.navri-tab-content {
    flex: 1;
    overflow-y: auto;
}

.navri-tab-pane {
    padding: 14px 12px;
}

.navri-tab-section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.8px;
    text-transform: uppercase;
    color: #78909c;
    margin-bottom: 10px;
}

/* ─── Form Elements ────────────────────────────────────────────────────────── */
.navri-form-group {
    margin-bottom: 16px;
}

.navri-label {
    display: block;
    font-size: 11px;
    color: #90a4ae;
    margin-bottom: 5px;
    font-weight: 500;
}

.navri-form-input {
    width: 100%;
    background: var(--theia-input-background, #2d2d2d);
    border: 1px solid var(--theia-input-border, #444);
    border-radius: 3px;
    color: var(--theia-input-foreground, #ccc);
    font-size: 12px;
    padding: 5px 8px;
    box-sizing: border-box;
    outline: none;
}

.navri-form-input:focus {
    border-color: var(--theia-focusBorder, #007fd4);
}

.navri-form-textarea {
    width: 100%;
    background: var(--theia-input-background, #2d2d2d);
    border: 1px solid var(--theia-input-border, #444);
    border-radius: 3px;
    color: var(--theia-input-foreground, #ccc);
    font-size: 12px;
    padding: 6px 8px;
    box-sizing: border-box;
    resize: vertical;
    outline: none;
    font-family: inherit;
    line-height: 1.4;
}

.navri-form-textarea:focus {
    border-color: var(--theia-focusBorder, #007fd4);
}

.navri-form-select {
    background: var(--theia-input-background, #2d2d2d);
    border: 1px solid var(--theia-input-border, #444);
    border-radius: 3px;
    color: var(--theia-input-foreground, #ccc);
    font-size: 12px;
    padding: 5px 8px;
    outline: none;
    cursor: pointer;
}

.navri-form-select:focus {
    border-color: var(--theia-focusBorder, #007fd4);
}

.navri-select-grow { flex: 1; min-width: 0; }

.navri-input-short {
    width: 56px;
    text-align: center;
}

.navri-hint {
    font-size: 10px;
    color: #546e7a;
    margin-top: 4px;
    line-height: 1.4;
}

/* ─── Domain Grid ──────────────────────────────────────────────────────────── */
.navri-domain-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 6px;
}

.navri-domain-card {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    background: var(--theia-editor-background, #252526);
    border: 1px solid var(--theia-panel-border, #333);
    border-radius: 4px;
    cursor: pointer;
    transition: border-color 0.15s, background 0.15s;
}

.navri-domain-card:hover {
    border-color: #4fc3f7;
    background: rgba(79, 195, 247, 0.05);
}

.navri-domain-card.selected {
    border-color: #4fc3f7;
    background: rgba(79, 195, 247, 0.1);
}

.navri-domain-icon { font-size: 16px; }
.navri-domain-name { font-size: 12px; font-weight: 500; }

/* ─── Skill Grid ───────────────────────────────────────────────────────────── */
.navri-skill-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 6px;
}

.navri-skill-card {
    position: relative;
    padding: 10px 12px;
    background: var(--theia-editor-background, #252526);
    border: 1px solid var(--theia-panel-border, #333);
    border-radius: 4px;
    cursor: pointer;
    transition: border-color 0.15s;
}

.navri-skill-card:hover { border-color: #546e7a; }
.navri-skill-card.selected {
    border-color: #42a5f5;
    background: rgba(66,165,245,0.08);
}

.navri-skill-card-top {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
}

.navri-skill-name {
    font-size: 12px;
    font-weight: 600;
    color: #e0e0e0;
    flex: 1;
}

.navri-skill-type {
    font-size: 9px;
    padding: 2px 5px;
    border-radius: 3px;
    text-transform: lowercase;
}

.navri-skill-type-query       { background: rgba(66,165,245,0.2); color: #64b5f6; }
.navri-skill-type-analysis    { background: rgba(171,71,188,0.2); color: #ce93d8; }
.navri-skill-type-discovery   { background: rgba(38,198,218,0.2); color: #80deea; }
.navri-skill-type-report      { background: rgba(255,167,38,0.2); color: #ffcc80; }
.navri-skill-type-transform   { background: rgba(102,187,106,0.2); color: #a5d6a7; }
.navri-skill-type-alert       { background: rgba(239,83,80,0.2); color: #ef9a9a; }
.navri-skill-type-notification{ background: rgba(120,144,156,0.2); color: #b0bec5; }

.navri-skill-desc {
    font-size: 11px;
    color: #78909c;
    line-height: 1.3;
}

.navri-skill-mcps {
    font-size: 10px;
    color: #546e7a;
    margin-top: 4px;
}

.navri-skill-check {
    position: absolute;
    top: 8px;
    right: 10px;
    color: #42a5f5;
    font-weight: 700;
    font-size: 13px;
}

/* ─── Data Products & MCPs ─────────────────────────────────────────────────── */
.navri-data-list,
.navri-mcp-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.navri-data-card,
.navri-mcp-card {
    padding: 9px 12px;
    background: var(--theia-editor-background, #252526);
    border: 1px solid var(--theia-panel-border, #333);
    border-radius: 4px;
    cursor: pointer;
    transition: border-color 0.15s;
}

.navri-data-card:hover, .navri-mcp-card:hover { border-color: #546e7a; }
.navri-data-card.selected { border-color: #66bb6a; background: rgba(102,187,106,0.07); }
.navri-mcp-card.selected  { border-color: #42a5f5; background: rgba(66,165,245,0.07); }

.navri-data-card-header,
.navri-mcp-card-header {
    display: flex;
    align-items: center;
    gap: 7px;
    margin-bottom: 4px;
}

.navri-data-domain-icon { font-size: 14px; }
.navri-data-name, .navri-mcp-name {
    flex: 1;
    font-size: 12px;
    font-weight: 600;
    color: #e0e0e0;
}

.navri-data-desc, .navri-mcp-desc {
    font-size: 11px;
    color: #78909c;
    line-height: 1.3;
}

.navri-data-meta {
    font-size: 10px;
    color: #546e7a;
    margin-top: 4px;
}

.navri-mcp-status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    flex-shrink: 0;
}

.navri-mcp-dot-connected  { background: #66bb6a; }
.navri-mcp-dot-simulated  { background: #ffa726; }
.navri-mcp-dot-disconnected { background: #616161; }

.navri-mcp-status-label {
    font-size: 10px;
    color: #546e7a;
}

.navri-check {
    color: #66bb6a;
    font-weight: 700;
    font-size: 13px;
}

/* ─── Workflow ─────────────────────────────────────────────────────────────── */
.navri-workflow-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 14px;
}

.navri-rules-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.navri-rule-card {
    background: var(--theia-editor-background, #252526);
    border: 1px solid var(--theia-panel-border, #333);
    border-radius: 5px;
    padding: 10px 12px;
    border-left: 3px solid #4fc3f7;
}

.navri-rule-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
}

.navri-rule-number {
    font-size: 10px;
    font-weight: 700;
    color: #4fc3f7;
    letter-spacing: 0.5px;
    text-transform: uppercase;
}

.navri-rule-remove {
    background: transparent;
    border: none;
    color: #546e7a;
    font-size: 16px;
    cursor: pointer;
    line-height: 1;
    padding: 0 2px;
}

.navri-rule-remove:hover { color: #e57373; }

.navri-rule-row {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 8px;
}

.navri-rule-row:last-child { margin-bottom: 0; }

.navri-rule-keyword {
    font-size: 11px;
    font-weight: 700;
    color: #4fc3f7;
    width: 38px;
    flex-shrink: 0;
}

.navri-rule-unit {
    font-size: 11px;
    color: #78909c;
    white-space: nowrap;
}

.navri-empty-workflow {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 32px 16px;
    text-align: center;
    color: #546e7a;
    font-size: 12px;
}

.navri-empty-workflow-icon {
    font-size: 32px;
    color: #2a3a4a;
}

/* ─── Review Tab ───────────────────────────────────────────────────────────── */
.navri-review-header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 16px;
}

.navri-local-badge {
    font-size: 9px;
    padding: 2px 6px;
    border-radius: 3px;
    background: rgba(79, 195, 247, 0.12);
    color: #4fc3f7;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    font-weight: 600;
}

.navri-review-sections {
    background: var(--theia-editor-background, #252526);
    border: 1px solid var(--theia-panel-border, #333);
    border-radius: 5px;
    overflow: hidden;
    margin-bottom: 16px;
}

.navri-review-row {
    display: flex;
    padding: 7px 12px;
    border-bottom: 1px solid var(--theia-panel-border, #2a2a2a);
    gap: 12px;
}

.navri-review-row:last-child { border-bottom: none; }

.navri-review-label {
    font-size: 11px;
    color: #78909c;
    width: 110px;
    flex-shrink: 0;
}

.navri-review-value {
    font-size: 11px;
    color: #b0bec5;
    flex: 1;
}

.navri-review-actions {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-bottom: 14px;
}

.navri-review-note {
    font-size: 11px;
    color: #546e7a;
    padding: 8px 10px;
    background: rgba(79, 195, 247, 0.04);
    border: 1px solid rgba(79, 195, 247, 0.1);
    border-radius: 4px;
    line-height: 1.4;
}

/* ─── MCP Inspector Icon ─────────────────────────────────────────────────── */
.navri-mcp-icon::before {
    content: '◫';
    font-size: 15px;
    font-style: normal;
}

/* ─── MCP Inspector Panel ────────────────────────────────────────────────── */
.navri-mcp-container { height: 100%; overflow: hidden; }
.navri-mcp-panel {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: var(--theia-sideBar-background, #1e1e1e);
    color: var(--theia-foreground, #cccccc);
    font-size: 12px;
    font-family: var(--theia-font-family, 'Segoe UI', sans-serif);
    overflow: hidden;
}
.navri-mcp-header {
    display: flex;
    align-items: center;
    padding: 12px 12px 10px;
    border-bottom: 1px solid var(--theia-panel-border, #333);
    background: linear-gradient(135deg, #0f1923 0%, #1a2332 100%);
    gap: 8px;
    flex-shrink: 0;
}
.navri-mcp-logo-mark { font-size: 22px; color: #4fc3f7; line-height: 1; }
.navri-mcp-title { font-size: 13px; font-weight: 700; color: #e8f4fd; }
.navri-mcp-subtitle { font-size: 9px; color: #78909c; letter-spacing: 0.8px; text-transform: uppercase; }
.navri-mcp-count-badge {
    font-size: 10px; padding: 2px 7px; border-radius: 10px; font-weight: 600;
    background: rgba(79,195,247,0.15); color: #4fc3f7;
}
.navri-mcp-list-panel {
    flex: 1; overflow-y: auto; padding: 8px;
    display: flex; flex-direction: column; gap: 8px;
}
.navri-mcp-empty {
    flex: 1; display: flex; flex-direction: column; align-items: center;
    justify-content: center; gap: 8px; padding: 32px 16px;
    text-align: center; color: #546e7a; font-size: 12px;
}

/* ─── MCP Card ───────────────────────────────────────────────────────────── */
.navri-mcpcard {
    background: var(--theia-editor-background, #252526);
    border: 1px solid var(--theia-panel-border, #333);
    border-left: 3px solid #26c6da;
    border-radius: 6px;
    padding: 10px 12px;
    cursor: default;
    transition: border-color 0.15s;
}
.navri-mcpcard:hover { border-color: #26c6da; }
.navri-mcpcard-header {
    display: flex; align-items: center; gap: 7px; margin-bottom: 6px;
}
.navri-mcp-dot {
    width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0;
}
.navri-mcp-dot-active { background: #66bb6a; box-shadow: 0 0 4px #66bb6a66; }
.navri-mcpcard-name {
    flex: 1; font-size: 13px; font-weight: 600; color: #e0e0e0;
}
.navri-mcp-auto-badge {
    font-size: 9px; padding: 2px 5px; border-radius: 3px;
    background: rgba(38,198,218,0.15); color: #26c6da;
    text-transform: uppercase; letter-spacing: 0.5px;
}
.navri-mcpcard-cmd {
    font-size: 11px; color: #78909c;
    font-family: 'Consolas', 'Courier New', monospace;
    margin-bottom: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.navri-mcpcard-cmd-kw { color: #4fc3f7; font-weight: 600; }
.navri-mcpcard-arg { color: #a5d6a7; }
.navri-mcpcard-path {
    font-size: 10px; color: #546e7a; margin-bottom: 8px;
    font-family: 'Consolas', monospace;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.navri-mcpcard-actions { display: flex; gap: 6px; }
.navri-mcp-btn {
    padding: 3px 8px; border: 1px solid #444; border-radius: 3px;
    background: transparent; color: #90a4ae; font-size: 11px; cursor: pointer;
}
.navri-mcp-btn:hover { border-color: #26c6da; color: #26c6da; }
.navri-mcp-btn-code:hover { border-color: #4fc3f7; color: #4fc3f7; }
`, "",{"version":3,"sources":["webpack://./../../../extensions/navri-agent-builder/src/browser/style/navri-agent-builder.css"],"names":[],"mappings":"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","sourcesContent":["/* ─── Builder Icon ─────────────────────────────────────────────────────────── */\n.navri-builder-icon::before {\n    content: '⬡';\n    font-size: 15px;\n    font-style: normal;\n}\n\n/* ─── Root ─────────────────────────────────────────────────────────────────── */\n.navri-builder-container {\n    height: 100%;\n    overflow: hidden;\n}\n\n.navri-builder-panel,\n.navri-form-panel {\n    display: flex;\n    flex-direction: column;\n    height: 100%;\n    background: var(--theia-sideBar-background, #1e1e1e);\n    color: var(--theia-foreground, #cccccc);\n    font-size: 12px;\n    font-family: var(--theia-font-family, 'Segoe UI', sans-serif);\n    overflow: hidden;\n}\n\n/* ─── Builder Header ───────────────────────────────────────────────────────── */\n.navri-builder-header {\n    display: flex;\n    align-items: center;\n    padding: 12px 12px 10px;\n    border-bottom: 1px solid var(--theia-panel-border, #333);\n    background: linear-gradient(135deg, #0f1923 0%, #1a2332 100%);\n    gap: 8px;\n    flex-shrink: 0;\n}\n\n.navri-builder-logo {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    flex: 1;\n}\n\n.navri-builder-logo-mark {\n    font-size: 22px;\n    color: #4fc3f7;\n    line-height: 1;\n}\n\n.navri-builder-title {\n    font-size: 13px;\n    font-weight: 700;\n    color: #e8f4fd;\n}\n\n.navri-builder-subtitle {\n    font-size: 9px;\n    color: #78909c;\n    letter-spacing: 0.8px;\n    text-transform: uppercase;\n}\n\n/* ─── Mode Badge ───────────────────────────────────────────────────────────── */\n.navri-mode-badge {\n    display: flex;\n    align-items: center;\n    gap: 5px;\n    padding: 4px 12px;\n    font-size: 10px;\n    color: #78909c;\n    background: rgba(79, 195, 247, 0.06);\n    border-bottom: 1px solid var(--theia-panel-border, #2a2a2a);\n    flex-shrink: 0;\n}\n\n.navri-mode-dot {\n    width: 5px;\n    height: 5px;\n    border-radius: 50%;\n    background: #4fc3f7;\n    flex-shrink: 0;\n}\n\n/* ─── Search ───────────────────────────────────────────────────────────────── */\n.navri-search-bar {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    padding: 6px 10px;\n    border-bottom: 1px solid var(--theia-panel-border, #2a2a2a);\n    flex-shrink: 0;\n}\n\n.navri-search-icon {\n    color: #666;\n    font-size: 14px;\n}\n\n.navri-search-input {\n    flex: 1;\n    background: transparent;\n    border: none;\n    outline: none;\n    color: var(--theia-foreground, #ccc);\n    font-size: 12px;\n}\n\n.navri-search-input::placeholder {\n    color: #555;\n}\n\n/* ─── Buttons ──────────────────────────────────────────────────────────────── */\n.navri-btn-new {\n    padding: 5px 10px;\n    background: var(--theia-button-background, #0e639c);\n    border: none;\n    border-radius: 3px;\n    color: #fff;\n    font-size: 11px;\n    font-weight: 600;\n    cursor: pointer;\n    white-space: nowrap;\n}\n\n.navri-btn-new:hover {\n    background: var(--theia-button-hoverBackground, #1177bb);\n}\n\n.navri-btn {\n    padding: 6px 12px;\n    border: 1px solid var(--theia-button-secondaryBorder, #555);\n    border-radius: 3px;\n    background: var(--theia-button-secondaryBackground, #3a3a3a);\n    color: var(--theia-button-secondaryForeground, #ccc);\n    font-size: 12px;\n    cursor: pointer;\n}\n\n.navri-btn:hover {\n    background: #484848;\n}\n\n.navri-btn-primary {\n    background: var(--theia-button-background, #0e639c);\n    border-color: var(--theia-button-background, #0e639c);\n    color: #fff;\n}\n\n.navri-btn-primary:hover {\n    background: var(--theia-button-hoverBackground, #1177bb);\n}\n\n.navri-btn-accent {\n    background: rgba(79, 195, 247, 0.15);\n    border-color: rgba(79, 195, 247, 0.5);\n    color: #4fc3f7;\n}\n\n.navri-btn-accent:hover {\n    background: rgba(79, 195, 247, 0.25);\n}\n\n.navri-btn-outline {\n    padding: 5px 10px;\n    background: transparent;\n    border: 1px solid var(--theia-panel-border, #444);\n    border-radius: 3px;\n    color: var(--theia-foreground, #ccc);\n    font-size: 11px;\n    cursor: pointer;\n}\n\n.navri-btn-outline:hover {\n    border-color: #4fc3f7;\n    color: #4fc3f7;\n}\n\n/* ─── Agent List ───────────────────────────────────────────────────────────── */\n.navri-agent-list {\n    flex: 1;\n    overflow-y: auto;\n    padding: 8px;\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n}\n\n/* ─── Agent Card ───────────────────────────────────────────────────────────── */\n.navri-agent-card {\n    background: var(--theia-editor-background, #252526);\n    border: 1px solid var(--theia-panel-border, #333);\n    border-radius: 6px;\n    padding: 10px 12px;\n    cursor: default;\n    transition: border-color 0.15s;\n}\n\n.navri-agent-card:hover {\n    border-color: #4fc3f7;\n}\n\n.navri-card-published { border-left: 3px solid #66bb6a; }\n.navri-card-approved  { border-left: 3px solid #42a5f5; }\n.navri-card-pending_approval { border-left: 3px solid #ffa726; }\n.navri-card-draft     { border-left: 3px solid #616161; }\n\n.navri-card-header {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    margin-bottom: 6px;\n}\n\n.navri-card-domain-icon {\n    font-size: 18px;\n    line-height: 1;\n}\n\n.navri-card-meta {\n    flex: 1;\n    min-width: 0;\n}\n\n.navri-card-name {\n    font-size: 13px;\n    font-weight: 600;\n    color: #e0e0e0;\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n}\n\n.navri-card-domain {\n    font-size: 10px;\n    color: #78909c;\n    text-transform: uppercase;\n    letter-spacing: 0.5px;\n}\n\n.navri-card-desc {\n    font-size: 11px;\n    color: #90a4ae;\n    margin-bottom: 8px;\n    line-height: 1.4;\n    display: -webkit-box;\n    -webkit-line-clamp: 2;\n    -webkit-box-orient: vertical;\n    overflow: hidden;\n}\n\n.navri-card-tags {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 4px;\n    margin-bottom: 8px;\n}\n\n.navri-tag {\n    font-size: 10px;\n    padding: 2px 6px;\n    border-radius: 3px;\n}\n\n.navri-tag-skill {\n    background: rgba(66, 165, 245, 0.15);\n    color: #64b5f6;\n}\n\n.navri-tag-data {\n    background: rgba(102, 187, 106, 0.15);\n    color: #81c784;\n}\n\n.navri-tag-more {\n    background: rgba(255,255,255,0.06);\n    color: #78909c;\n}\n\n.navri-card-footer {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n}\n\n.navri-card-updated {\n    font-size: 10px;\n    color: #546e7a;\n}\n\n.navri-card-actions {\n    display: flex;\n    gap: 4px;\n}\n\n.navri-icon-btn {\n    width: 24px;\n    height: 24px;\n    background: transparent;\n    border: 1px solid transparent;\n    border-radius: 3px;\n    color: #78909c;\n    cursor: pointer;\n    font-size: 13px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\n.navri-icon-btn:hover {\n    background: rgba(255,255,255,0.06);\n    border-color: #444;\n    color: #ccc;\n}\n\n.navri-icon-btn-danger:hover {\n    background: rgba(244, 67, 54, 0.12);\n    border-color: #e57373;\n    color: #e57373;\n}\n\n/* ─── Status Badges ────────────────────────────────────────────────────────── */\n.navri-status-badge {\n    font-size: 10px;\n    padding: 2px 7px;\n    border-radius: 10px;\n    font-weight: 600;\n    white-space: nowrap;\n}\n\n.status-draft     { background: rgba(97,97,97,0.25); color: #9e9e9e; }\n.status-pending   { background: rgba(255,167,38,0.18); color: #ffa726; }\n.status-approved  { background: rgba(66,165,245,0.18); color: #42a5f5; }\n.status-published { background: rgba(102,187,106,0.18); color: #66bb6a; }\n\n/* ─── Empty State ──────────────────────────────────────────────────────────── */\n.navri-empty-state {\n    flex: 1;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    gap: 8px;\n    padding: 32px 16px;\n    text-align: center;\n}\n\n.navri-empty-icon {\n    font-size: 40px;\n    color: #2a3a4a;\n}\n\n.navri-empty-text {\n    font-size: 13px;\n    color: #546e7a;\n    font-weight: 500;\n}\n\n.navri-empty-sub {\n    font-size: 11px;\n    color: #37474f;\n}\n\n/* ─── Form Topbar ──────────────────────────────────────────────────────────── */\n.navri-form-topbar {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    padding: 8px 12px;\n    border-bottom: 1px solid var(--theia-panel-border, #333);\n    background: var(--theia-editor-background, #252526);\n    flex-shrink: 0;\n}\n\n.navri-back-btn {\n    background: transparent;\n    border: none;\n    color: #4fc3f7;\n    font-size: 11px;\n    cursor: pointer;\n    padding: 3px 0;\n    white-space: nowrap;\n}\n\n.navri-back-btn:hover { text-decoration: underline; }\n\n.navri-form-title {\n    flex: 1;\n    font-size: 13px;\n    font-weight: 600;\n    margin: 0;\n    color: #e0e0e0;\n}\n\n/* ─── Tab Navigation ───────────────────────────────────────────────────────── */\n.navri-tab-nav {\n    display: flex;\n    overflow-x: auto;\n    border-bottom: 1px solid var(--theia-panel-border, #333);\n    background: var(--theia-editor-background, #252526);\n    flex-shrink: 0;\n}\n\n.navri-tab-nav::-webkit-scrollbar { height: 2px; }\n.navri-tab-nav::-webkit-scrollbar-thumb { background: #333; }\n\n.navri-tab-btn {\n    padding: 7px 12px;\n    background: transparent;\n    border: none;\n    border-bottom: 2px solid transparent;\n    color: #78909c;\n    font-size: 11px;\n    cursor: pointer;\n    white-space: nowrap;\n    transition: color 0.15s, border-color 0.15s;\n}\n\n.navri-tab-btn:hover { color: #b0bec5; }\n.navri-tab-btn.active {\n    color: #4fc3f7;\n    border-bottom-color: #4fc3f7;\n}\n\n/* ─── Tab Content ──────────────────────────────────────────────────────────── */\n.navri-tab-content {\n    flex: 1;\n    overflow-y: auto;\n}\n\n.navri-tab-pane {\n    padding: 14px 12px;\n}\n\n.navri-tab-section-header {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    font-size: 10px;\n    font-weight: 700;\n    letter-spacing: 0.8px;\n    text-transform: uppercase;\n    color: #78909c;\n    margin-bottom: 10px;\n}\n\n/* ─── Form Elements ────────────────────────────────────────────────────────── */\n.navri-form-group {\n    margin-bottom: 16px;\n}\n\n.navri-label {\n    display: block;\n    font-size: 11px;\n    color: #90a4ae;\n    margin-bottom: 5px;\n    font-weight: 500;\n}\n\n.navri-form-input {\n    width: 100%;\n    background: var(--theia-input-background, #2d2d2d);\n    border: 1px solid var(--theia-input-border, #444);\n    border-radius: 3px;\n    color: var(--theia-input-foreground, #ccc);\n    font-size: 12px;\n    padding: 5px 8px;\n    box-sizing: border-box;\n    outline: none;\n}\n\n.navri-form-input:focus {\n    border-color: var(--theia-focusBorder, #007fd4);\n}\n\n.navri-form-textarea {\n    width: 100%;\n    background: var(--theia-input-background, #2d2d2d);\n    border: 1px solid var(--theia-input-border, #444);\n    border-radius: 3px;\n    color: var(--theia-input-foreground, #ccc);\n    font-size: 12px;\n    padding: 6px 8px;\n    box-sizing: border-box;\n    resize: vertical;\n    outline: none;\n    font-family: inherit;\n    line-height: 1.4;\n}\n\n.navri-form-textarea:focus {\n    border-color: var(--theia-focusBorder, #007fd4);\n}\n\n.navri-form-select {\n    background: var(--theia-input-background, #2d2d2d);\n    border: 1px solid var(--theia-input-border, #444);\n    border-radius: 3px;\n    color: var(--theia-input-foreground, #ccc);\n    font-size: 12px;\n    padding: 5px 8px;\n    outline: none;\n    cursor: pointer;\n}\n\n.navri-form-select:focus {\n    border-color: var(--theia-focusBorder, #007fd4);\n}\n\n.navri-select-grow { flex: 1; min-width: 0; }\n\n.navri-input-short {\n    width: 56px;\n    text-align: center;\n}\n\n.navri-hint {\n    font-size: 10px;\n    color: #546e7a;\n    margin-top: 4px;\n    line-height: 1.4;\n}\n\n/* ─── Domain Grid ──────────────────────────────────────────────────────────── */\n.navri-domain-grid {\n    display: grid;\n    grid-template-columns: repeat(2, 1fr);\n    gap: 6px;\n}\n\n.navri-domain-card {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    padding: 8px 10px;\n    background: var(--theia-editor-background, #252526);\n    border: 1px solid var(--theia-panel-border, #333);\n    border-radius: 4px;\n    cursor: pointer;\n    transition: border-color 0.15s, background 0.15s;\n}\n\n.navri-domain-card:hover {\n    border-color: #4fc3f7;\n    background: rgba(79, 195, 247, 0.05);\n}\n\n.navri-domain-card.selected {\n    border-color: #4fc3f7;\n    background: rgba(79, 195, 247, 0.1);\n}\n\n.navri-domain-icon { font-size: 16px; }\n.navri-domain-name { font-size: 12px; font-weight: 500; }\n\n/* ─── Skill Grid ───────────────────────────────────────────────────────────── */\n.navri-skill-grid {\n    display: grid;\n    grid-template-columns: 1fr;\n    gap: 6px;\n}\n\n.navri-skill-card {\n    position: relative;\n    padding: 10px 12px;\n    background: var(--theia-editor-background, #252526);\n    border: 1px solid var(--theia-panel-border, #333);\n    border-radius: 4px;\n    cursor: pointer;\n    transition: border-color 0.15s;\n}\n\n.navri-skill-card:hover { border-color: #546e7a; }\n.navri-skill-card.selected {\n    border-color: #42a5f5;\n    background: rgba(66,165,245,0.08);\n}\n\n.navri-skill-card-top {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    margin-bottom: 4px;\n}\n\n.navri-skill-name {\n    font-size: 12px;\n    font-weight: 600;\n    color: #e0e0e0;\n    flex: 1;\n}\n\n.navri-skill-type {\n    font-size: 9px;\n    padding: 2px 5px;\n    border-radius: 3px;\n    text-transform: lowercase;\n}\n\n.navri-skill-type-query       { background: rgba(66,165,245,0.2); color: #64b5f6; }\n.navri-skill-type-analysis    { background: rgba(171,71,188,0.2); color: #ce93d8; }\n.navri-skill-type-discovery   { background: rgba(38,198,218,0.2); color: #80deea; }\n.navri-skill-type-report      { background: rgba(255,167,38,0.2); color: #ffcc80; }\n.navri-skill-type-transform   { background: rgba(102,187,106,0.2); color: #a5d6a7; }\n.navri-skill-type-alert       { background: rgba(239,83,80,0.2); color: #ef9a9a; }\n.navri-skill-type-notification{ background: rgba(120,144,156,0.2); color: #b0bec5; }\n\n.navri-skill-desc {\n    font-size: 11px;\n    color: #78909c;\n    line-height: 1.3;\n}\n\n.navri-skill-mcps {\n    font-size: 10px;\n    color: #546e7a;\n    margin-top: 4px;\n}\n\n.navri-skill-check {\n    position: absolute;\n    top: 8px;\n    right: 10px;\n    color: #42a5f5;\n    font-weight: 700;\n    font-size: 13px;\n}\n\n/* ─── Data Products & MCPs ─────────────────────────────────────────────────── */\n.navri-data-list,\n.navri-mcp-list {\n    display: flex;\n    flex-direction: column;\n    gap: 6px;\n}\n\n.navri-data-card,\n.navri-mcp-card {\n    padding: 9px 12px;\n    background: var(--theia-editor-background, #252526);\n    border: 1px solid var(--theia-panel-border, #333);\n    border-radius: 4px;\n    cursor: pointer;\n    transition: border-color 0.15s;\n}\n\n.navri-data-card:hover, .navri-mcp-card:hover { border-color: #546e7a; }\n.navri-data-card.selected { border-color: #66bb6a; background: rgba(102,187,106,0.07); }\n.navri-mcp-card.selected  { border-color: #42a5f5; background: rgba(66,165,245,0.07); }\n\n.navri-data-card-header,\n.navri-mcp-card-header {\n    display: flex;\n    align-items: center;\n    gap: 7px;\n    margin-bottom: 4px;\n}\n\n.navri-data-domain-icon { font-size: 14px; }\n.navri-data-name, .navri-mcp-name {\n    flex: 1;\n    font-size: 12px;\n    font-weight: 600;\n    color: #e0e0e0;\n}\n\n.navri-data-desc, .navri-mcp-desc {\n    font-size: 11px;\n    color: #78909c;\n    line-height: 1.3;\n}\n\n.navri-data-meta {\n    font-size: 10px;\n    color: #546e7a;\n    margin-top: 4px;\n}\n\n.navri-mcp-status-dot {\n    width: 6px;\n    height: 6px;\n    border-radius: 50%;\n    flex-shrink: 0;\n}\n\n.navri-mcp-dot-connected  { background: #66bb6a; }\n.navri-mcp-dot-simulated  { background: #ffa726; }\n.navri-mcp-dot-disconnected { background: #616161; }\n\n.navri-mcp-status-label {\n    font-size: 10px;\n    color: #546e7a;\n}\n\n.navri-check {\n    color: #66bb6a;\n    font-weight: 700;\n    font-size: 13px;\n}\n\n/* ─── Workflow ─────────────────────────────────────────────────────────────── */\n.navri-workflow-header {\n    display: flex;\n    align-items: flex-start;\n    justify-content: space-between;\n    gap: 8px;\n    margin-bottom: 14px;\n}\n\n.navri-rules-list {\n    display: flex;\n    flex-direction: column;\n    gap: 10px;\n}\n\n.navri-rule-card {\n    background: var(--theia-editor-background, #252526);\n    border: 1px solid var(--theia-panel-border, #333);\n    border-radius: 5px;\n    padding: 10px 12px;\n    border-left: 3px solid #4fc3f7;\n}\n\n.navri-rule-header {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    margin-bottom: 10px;\n}\n\n.navri-rule-number {\n    font-size: 10px;\n    font-weight: 700;\n    color: #4fc3f7;\n    letter-spacing: 0.5px;\n    text-transform: uppercase;\n}\n\n.navri-rule-remove {\n    background: transparent;\n    border: none;\n    color: #546e7a;\n    font-size: 16px;\n    cursor: pointer;\n    line-height: 1;\n    padding: 0 2px;\n}\n\n.navri-rule-remove:hover { color: #e57373; }\n\n.navri-rule-row {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    margin-bottom: 8px;\n}\n\n.navri-rule-row:last-child { margin-bottom: 0; }\n\n.navri-rule-keyword {\n    font-size: 11px;\n    font-weight: 700;\n    color: #4fc3f7;\n    width: 38px;\n    flex-shrink: 0;\n}\n\n.navri-rule-unit {\n    font-size: 11px;\n    color: #78909c;\n    white-space: nowrap;\n}\n\n.navri-empty-workflow {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 8px;\n    padding: 32px 16px;\n    text-align: center;\n    color: #546e7a;\n    font-size: 12px;\n}\n\n.navri-empty-workflow-icon {\n    font-size: 32px;\n    color: #2a3a4a;\n}\n\n/* ─── Review Tab ───────────────────────────────────────────────────────────── */\n.navri-review-header {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    margin-bottom: 16px;\n}\n\n.navri-local-badge {\n    font-size: 9px;\n    padding: 2px 6px;\n    border-radius: 3px;\n    background: rgba(79, 195, 247, 0.12);\n    color: #4fc3f7;\n    text-transform: uppercase;\n    letter-spacing: 0.5px;\n    font-weight: 600;\n}\n\n.navri-review-sections {\n    background: var(--theia-editor-background, #252526);\n    border: 1px solid var(--theia-panel-border, #333);\n    border-radius: 5px;\n    overflow: hidden;\n    margin-bottom: 16px;\n}\n\n.navri-review-row {\n    display: flex;\n    padding: 7px 12px;\n    border-bottom: 1px solid var(--theia-panel-border, #2a2a2a);\n    gap: 12px;\n}\n\n.navri-review-row:last-child { border-bottom: none; }\n\n.navri-review-label {\n    font-size: 11px;\n    color: #78909c;\n    width: 110px;\n    flex-shrink: 0;\n}\n\n.navri-review-value {\n    font-size: 11px;\n    color: #b0bec5;\n    flex: 1;\n}\n\n.navri-review-actions {\n    display: flex;\n    flex-direction: column;\n    gap: 6px;\n    margin-bottom: 14px;\n}\n\n.navri-review-note {\n    font-size: 11px;\n    color: #546e7a;\n    padding: 8px 10px;\n    background: rgba(79, 195, 247, 0.04);\n    border: 1px solid rgba(79, 195, 247, 0.1);\n    border-radius: 4px;\n    line-height: 1.4;\n}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "../../../extensions/navri-agent-builder/lib/browser/navri-agent-builder-contribution.js"
/*!***********************************************************************************************!*\
  !*** ../../../extensions/navri-agent-builder/lib/browser/navri-agent-builder-contribution.js ***!
  \***********************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.NavriAgentBuilderContribution = void 0;
const inversify_1 = __webpack_require__(/*! @theia/core/shared/inversify */ "../../node_modules/@theia/core/shared/inversify/index.js");
const browser_1 = __webpack_require__(/*! @theia/core/lib/browser */ "../../node_modules/@theia/core/lib/browser/index.js");
const navri_agent_builder_widget_1 = __webpack_require__(/*! ./navri-agent-builder-widget */ "../../../extensions/navri-agent-builder/lib/browser/navri-agent-builder-widget.js");
let NavriAgentBuilderContribution = class NavriAgentBuilderContribution extends browser_1.AbstractViewContribution {
    constructor() {
        super({
            widgetId: navri_agent_builder_widget_1.NavriAgentBuilderWidget.ID,
            widgetName: navri_agent_builder_widget_1.NavriAgentBuilderWidget.LABEL,
            defaultWidgetOptions: {
                area: 'left',
                rank: 400
            },
            toggleCommandId: 'navri.agentBuilder.toggle'
        });
    }
    async initializeLayout(_app) {
        await this.openView({ activate: false, reveal: false });
    }
};
NavriAgentBuilderContribution = __decorate([
    (0, inversify_1.injectable)(),
    __metadata("design:paramtypes", [])
], NavriAgentBuilderContribution);
exports.NavriAgentBuilderContribution = NavriAgentBuilderContribution;


/***/ },

/***/ "../../../extensions/navri-agent-builder/lib/browser/navri-agent-builder-frontend-module.js"
/*!**************************************************************************************************!*\
  !*** ../../../extensions/navri-agent-builder/lib/browser/navri-agent-builder-frontend-module.js ***!
  \**************************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
__webpack_require__(/*! ../../src/browser/style/navri-agent-builder.css */ "../../../extensions/navri-agent-builder/src/browser/style/navri-agent-builder.css");
const inversify_1 = __webpack_require__(/*! @theia/core/shared/inversify */ "../../node_modules/@theia/core/shared/inversify/index.js");
const browser_1 = __webpack_require__(/*! @theia/core/lib/browser */ "../../node_modules/@theia/core/lib/browser/index.js");
const navri_agent_builder_widget_1 = __webpack_require__(/*! ./navri-agent-builder-widget */ "../../../extensions/navri-agent-builder/lib/browser/navri-agent-builder-widget.js");
const navri_agent_builder_contribution_1 = __webpack_require__(/*! ./navri-agent-builder-contribution */ "../../../extensions/navri-agent-builder/lib/browser/navri-agent-builder-contribution.js");
const navri_agent_builder_service_1 = __webpack_require__(/*! ./navri-agent-builder-service */ "../../../extensions/navri-agent-builder/lib/browser/navri-agent-builder-service.js");
// ─── NavriMcpPanelWidget & Contribution (inline patch — no DI deps) ───────
var __dec_mcp = function(d,t,k,c){var n=arguments.length,r=n<3?t:c===null?c=Object.getOwnPropertyDescriptor(t,k):c,e;if(typeof Reflect==="object"&&typeof Reflect.decorate==="function")r=Reflect.decorate(d,t,k,c);else for(var i=d.length-1;i>=0;i--)if(e=d[i])r=(n<3?e(r):n>3?e(t,k,r):e(t,k))||r;return n>3&&r&&Object.defineProperty(t,k,r),r;};
var react_widget_mcp = (function(){try{return __webpack_require__("../../node_modules/@theia/core/lib/browser/widgets/react-widget.js");}catch(e){return null;}})();
var React_mcp = (function(){try{return __webpack_require__("../../node_modules/react/index.js");}catch(e){return null;}})();

var NavriMcpPanelWidget = (react_widget_mcp && React_mcp) ? (function(){
    var W = class NavriMcpPanelWidget extends react_widget_mcp.ReactWidget {
        mcpInit() {
            this.id = 'navri-mcp-panel';
            this.title.label = 'MCP Inspector';
            this.title.caption = 'CVP MCP Inspector';
            this.title.closable = true;
            this.title.iconClass = 'navri-mcp-icon';
            this.addClass('navri-mcp-container');
            this.update();
            // If MCPs not yet available (panel opened before ready), poll until populated
            var self = this;
            if (!window.__navriMcpServersConfig) {
                var attempts = 0;
                var poll = setInterval(function() {
                    attempts++;
                    if (window.__navriMcpServersConfig || attempts > 20) { clearInterval(poll); self.update(); }
                }, 500);
            }
        }
        getMcps() {
            try {
                var v;
                // Primary: read from global set by McpFrontendApplicationContribution after ready
                try { if(window.__navriMcpServersConfig && typeof window.__navriMcpServersConfig === 'object') v=window.__navriMcpServersConfig; } catch(e){}
                // Fallback: try preferenceService directly (may be empty if not yet ready)
                if (!v || !Object.keys(v).length) { try { if(window.__navriPreferenceService) v=window.__navriPreferenceService.get('ai-features.mcp.mcpServers',{}); } catch(e){} }
                if (!v || !Object.keys(v).length) { try { var s=window.__navriAISettingsService; if(s&&s.preferenceService) v=s.preferenceService.get('ai-features.mcp.mcpServers',{}); } catch(e){} }
                if (!v || typeof v !== 'object' || !Object.keys(v).length) return [];
                return Object.keys(v).map(function(id){ var c=v[id]; return {id:id,command:c.command||'',args:c.args||[],autostart:!!c.autostart}; });
            } catch(e) { return []; }
        }
        getDbg() {
            var lines=[];
            try {
                lines.push('mcpCfg:'+( window.__navriMcpServersConfig ? JSON.stringify(Object.keys(window.__navriMcpServersConfig)) : 'null'));
                lines.push('ps1:'+( window.__navriPreferenceService ? 'ok' : 'null'));
                lines.push('ais:'+( window.__navriAISettingsService ? 'ok' : 'null'));
            } catch(e) {}
            return lines.join('\n');
        }
        getFolder(args) {
            if (!args || !args[0]) return '';
            var p=args[0], i=Math.max(p.lastIndexOf('/'),p.lastIndexOf('\\'));
            return i>0?p.substring(0,i):p;
        }
        makeUri(fp) { var n=fp.replace(/\\/g,'/'); return n.startsWith('/')?'file://'+n:'file:///'+n; }
        openFolder(fp) {
            // Open folder in OS file manager via Theia Electron preload (contextBridge)
            try { window.electronTheiaCore.openWithSystemApp(this.makeUri(fp)); return; } catch(e){}
            try { window.electronTheiaCore.showItemInFolder(fp.replace(/\//g,'\\')); } catch(e2){}
        }
        openFile(fp) {
            // Open file in Theia editor via OpenerService (set from shell.openerService in onStart)
            try { var os=window.__navriOpenerService; if(os){ os.open(new browser_1.URI(this.makeUri(fp))); return; } } catch(e){}
            // Fallback: system app (opens Windows dialog)
            try { window.electronTheiaCore.openWithSystemApp(this.makeUri(fp)); } catch(e2){}
        }
        render() {
            var R=React_mcp, self=this, mcps=this.getMcps(), dbg=this.getDbg();
            var cards=mcps.map(function(m){
                var folder=self.getFolder(m.args), sf=m.args[0]||'';
                return R.createElement('div',{key:m.id,className:'navri-mcpcard'},
                    R.createElement('div',{className:'navri-mcpcard-header'},
                        R.createElement('span',{className:'navri-mcp-dot navri-mcp-dot-active'}),
                        R.createElement('span',{className:'navri-mcpcard-name'},m.id),
                        m.autostart?R.createElement('span',{className:'navri-mcp-auto-badge'},'autostart'):null
                    ),
                    R.createElement('div',{className:'navri-mcpcard-cmd'},
                        R.createElement('span',{className:'navri-mcpcard-cmd-kw'},m.command+' '),
                        m.args.map(function(a,i){return R.createElement('span',{key:i,className:'navri-mcpcard-arg'},a);})
                    ),
                    folder?R.createElement('div',{className:'navri-mcpcard-path'},folder):null,
                    R.createElement('div',{className:'navri-mcpcard-actions'},
                        folder?R.createElement('button',{className:'navri-mcp-btn',onClick:function(){self.openFolder(folder);}},'\u21b3 Pasta'):null,
                        sf?R.createElement('button',{className:'navri-mcp-btn navri-mcp-btn-code',onClick:function(){self.openFile(sf);}},'\u007b\u007d C\u00f3digo'):null
                    )
                );
            });
            return R.createElement('div',{className:'navri-mcp-panel'},
                R.createElement('div',{className:'navri-mcp-header'},
                    R.createElement('span',{className:'navri-mcp-logo-mark'},'\u27d0'),
                    R.createElement('div',{style:{flex:1}},
                        R.createElement('div',{className:'navri-mcp-title'},'MCP Inspector'),
                        R.createElement('div',{className:'navri-mcp-subtitle'},'CVP AgentHub Platform')
                    ),
                    mcps.length>0?R.createElement('span',{className:'navri-mcp-count-badge'},mcps.length+' MCPs'):null
                ),
                mcps.length===0
                    ?R.createElement('div',{className:'navri-mcp-empty'},R.createElement('div',{style:{fontSize:32,color:'#2a3a4a'}},'\u27d0'),R.createElement('div',null,'Nenhum MCP configurado'),R.createElement('pre',{style:{fontSize:9,color:'#999',marginTop:8,textAlign:'left',whiteSpace:'pre-wrap',wordBreak:'break-all'}},dbg))
                    :R.createElement('div',{className:'navri-mcp-list-panel'},cards)
            );
        }
    };
    W.ID = 'navri-mcp-panel';
    W.LABEL = 'MCP Inspector';
    __dec_mcp([(0,inversify_1.postConstruct)()], W.prototype, "mcpInit", void 0);
    W = __dec_mcp([(0,inversify_1.injectable)()], W);
    return W;
})() : null;

var NavriMcpPanelContribution = (NavriMcpPanelWidget) ? (function(){
    var C = class NavriMcpPanelContribution extends browser_1.AbstractViewContribution {
        constructor() { super({widgetId:'navri-mcp-panel',widgetName:'MCP Inspector',defaultWidgetOptions:{area:'left',rank:450},toggleCommandId:'navri.mcpPanel.toggle'}); }
        onStart() {
            // Expose shell.openerService globally — shell is injected by AbstractViewContribution
            try { if(this.shell && this.shell.openerService) window.__navriOpenerService = this.shell.openerService; } catch(e) {}
        }
    };
    C = __dec_mcp([(0,inversify_1.injectable)()], C);
    return C;
})() : null;
// ─────────────────────────────────────────────────────────────────────────────

exports["default"] = new inversify_1.ContainerModule(bind => {
    bind(navri_agent_builder_service_1.NavriAgentBuilderService).toSelf().inSingletonScope();
    (0, browser_1.bindViewContribution)(bind, navri_agent_builder_contribution_1.NavriAgentBuilderContribution);
    bind(browser_1.FrontendApplicationContribution).toService(navri_agent_builder_contribution_1.NavriAgentBuilderContribution);
    bind(navri_agent_builder_widget_1.NavriAgentBuilderWidget).toSelf();
    bind(browser_1.WidgetFactory).toDynamicValue(context => ({
        id: navri_agent_builder_widget_1.NavriAgentBuilderWidget.ID,
        createWidget: () => context.container.get(navri_agent_builder_widget_1.NavriAgentBuilderWidget)
    })).inSingletonScope();
    // Expose CommandService + PreferenceService + OpenerService globally for MCP Inspector
    bind(browser_1.FrontendApplicationContribution).toDynamicValue(function(context) {
        return {
            onStart: async function() {
                try { window.__navriCommandService = context.container.get(browser_1.CommandService); } catch(e) {}
                try { window.__navriPreferenceService = context.container.get(browser_1.PreferenceService); } catch(e) {}
                try { window.__navriOpenerService = context.container.get(browser_1.OpenerService); } catch(e) {}
            }
        };
    }).inSingletonScope();
    // MCP Inspector (guarded — only registers if widget/contribution loaded correctly)
    if (NavriMcpPanelWidget && NavriMcpPanelContribution) {
        try {
            (0, browser_1.bindViewContribution)(bind, NavriMcpPanelContribution);
            bind(browser_1.FrontendApplicationContribution).toService(NavriMcpPanelContribution);
            bind(NavriMcpPanelWidget).toSelf();
            bind(browser_1.WidgetFactory).toDynamicValue(function(context){ return {id:'navri-mcp-panel',createWidget:function(){return context.container.get(NavriMcpPanelWidget);}};}).inSingletonScope();
        } catch(e) { console.warn('[navri-mcp] panel registration failed:', e); }
    }
});


/***/ },

/***/ "../../../extensions/navri-agent-builder/lib/browser/navri-agent-builder-service.js"
/*!******************************************************************************************!*\
  !*** ../../../extensions/navri-agent-builder/lib/browser/navri-agent-builder-service.js ***!
  \******************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.NavriAgentBuilderService = void 0;
const inversify_1 = __webpack_require__(/*! @theia/core/shared/inversify */ "../../node_modules/@theia/core/shared/inversify/index.js");
const navri_control_plane_1 = __webpack_require__(/*! ../common/navri-control-plane */ "../../../extensions/navri-agent-builder/lib/common/navri-control-plane.js");
const navri_local_catalog_1 = __webpack_require__(/*! ./navri-local-catalog */ "../../../extensions/navri-agent-builder/lib/browser/navri-local-catalog.js");
const AGENTS_STORAGE_KEY = 'navri:agent-definitions:v1';
const DEPLOYMENT_MODE = 'local_only';
const _API_BASE_BUILDER = 'http://localhost:5000';
const _TIMEOUT_BUILDER = 4000;
let NavriAgentBuilderService = class NavriAgentBuilderService {
    constructor() {
        this.controlPlaneClient = new navri_control_plane_1.LocalNavriControlPlaneClient(navri_local_catalog_1.LOCAL_CATALOG);
        // Catálogo mutável — começa com dados locais, enriquecido pela API
        this._catalog = Object.assign({}, navri_local_catalog_1.LOCAL_CATALOG, { mcps: [...navri_local_catalog_1.LOCAL_CATALOG.mcps] });
        this._backendAgents = [];
    }
    getDeploymentMode() {
        return DEPLOYMENT_MODE;
    }
    getCatalog() {
        return this._catalog;
    }
    getControlPlaneClient() {
        return this.controlPlaneClient;
    }
    async refreshMcpsFromApi() {
        try {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), _TIMEOUT_BUILDER);
            const res = await fetch(`${_API_BASE_BUILDER}/api/mcps/ativos`, { signal: controller.signal });
            clearTimeout(timer);
            if (!res.ok) return;
            const data = await res.json();
            const mcps = data.entidade || data.Entidade || [];
            if (!Array.isArray(mcps) || mcps.length === 0) return;
            const apiMcps = mcps.map(m => ({
                id:           m.codMcp        || m.CodMcp        || String(m.idMcp || m.IdMcp || ''),
                name:         m.nomMcp        || m.NomMcp        || '',
                description:  m.desMcp        || m.DesMcp        || '',
                endpoint:     m.txtArgsMcp    || m.TxtArgsMcp    || m.txtCommandMcp || m.TxtCommandMcp || '',
                status:       (m.staMcp || m.StaMcp) === 'A' ? 'connected' : 'disconnected',
                capabilities: (m.txtCapabilitiesMcp || m.TxtCapabilitiesMcp || '').split(',').map(s => s.trim()).filter(Boolean),
            }));
            const localById = new Map(this._catalog.mcps.map(m => [m.id, m]));
            for (const apiMcp of apiMcps) { localById.set(apiMcp.id, apiMcp); }
            this._catalog = Object.assign({}, this._catalog, { mcps: Array.from(localById.values()) });
        } catch (_a) {
            // Falha silenciosa — catálogo local permanece ativo
        }
    }
    getBackendAgents() {
        return this._backendAgents;
    }
    async refreshAgentesFromApi() {
        try {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), _TIMEOUT_BUILDER);
            const res = await fetch(`${_API_BASE_BUILDER}/api/agentes/ativos`, { signal: controller.signal });
            clearTimeout(timer);
            if (!res.ok) return;
            const data = await res.json();
            const agentes = data.entidade || data.Entidade || [];
            if (!Array.isArray(agentes) || agentes.length === 0) return;
            this._backendAgents = agentes.map(a => {
                const codAge        = a.codAge        || a.CodAge        || '';
                const nomAge        = a.nomAge        || a.NomAge        || '';
                const desAge        = a.desAge        || a.DesAge        || '';
                const txtDominioAge = a.txtDominioAge || a.TxtDominioAge || 'propostas';
                const txtSkillsAge  = a.txtSkillsAge  || a.TxtSkillsAge  || '';
                const txtMcpsAge    = a.txtMcpsAge    || a.TxtMcpsAge    || '';
                const codModeloAge  = a.codModeloAge  || a.CodModeloAge  || 'mock';
                const dthInclusao   = a.dthInclusaoAge || a.DthInclusaoAge || new Date().toISOString();
                const dthAlteracao  = a.dthAlteracaoAge || a.DthAlteracaoAge || dthInclusao;
                return {
                    id: codAge, name: nomAge, description: desAge, objective: '',
                    businessDomain: txtDominioAge, templateId: undefined,
                    skills: txtSkillsAge ? txtSkillsAge.split(',').map(s => s.trim()).filter(Boolean) : [],
                    mcps:   txtMcpsAge   ? txtMcpsAge.split(',').map(s => s.trim()).filter(Boolean)   : [],
                    dataProducts: [], workflow: [], status: 'published',
                    llmProvider: codModeloAge, createdAt: dthInclusao, updatedAt: dthAlteracao,
                };
            });
        } catch (_a) {
            // Falha silenciosa
        }
    }
    // ─── Agent Persistence ───────────────────────────────────────────────────
    loadAgents() {
        try {
            const raw = localStorage.getItem(AGENTS_STORAGE_KEY);
            return raw ? JSON.parse(raw) : this.defaultAgents();
        }
        catch (_a) {
            return this.defaultAgents();
        }
    }
    saveAgents(agents) {
        try {
            localStorage.setItem(AGENTS_STORAGE_KEY, JSON.stringify(agents));
        }
        catch (_a) {
            // localStorage might be unavailable in some contexts — fail silently
        }
    }
    // ─── API Sync (Phase 2) ──────────────────────────────────────────────────
    // When deploymentMode = control_plane_enabled, these will push to the backend.
    async pushAgentToBackend(_agent) {
        if (DEPLOYMENT_MODE === 'local_only')
            return;
        // TODO: POST http://localhost:5080/api/agents
    }
    async submitForApproval(_agentId) {
        if (DEPLOYMENT_MODE === 'local_only') {
            // In local mode, approval is simulated — mark as pending locally.
        }
        // TODO: POST http://localhost:5080/api/agents/:id/submit-approval
    }
    // ─── Default agents (first run) ──────────────────────────────────────────
    defaultAgents() {
        return [
            {
                id: 'demo-agent-001',
                name: 'Monitor de Propostas',
                description: 'Monitora propostas emitidas e não pagas, gerando alertas automáticos.',
                objective: 'Garantir follow-up de propostas pendentes em até 5 dias úteis.',
                businessDomain: 'propostas',
                templateId: 'template_proposal_monitor',
                skills: ['search_data_assets', 'create_sentinel_alert', 'send_email_notification'],
                mcps: ['sql_server_mcp', 'sentinel_mcp'],
                dataProducts: ['dp_proposta'],
                workflow: [
                    {
                        id: 'rule-demo-01',
                        condition: { eventType: 'proposal.not_paid', parameter: '5' },
                        action: { skillId: 'create_sentinel_alert', label: 'Criar alerta', parameters: { severity: 'medium' } },
                    },
                ],
                status: 'published',
                llmProvider: 'mock',
                createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
                updatedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
            },
            {
                id: 'demo-agent-002',
                name: 'Configurador de Alertas Sentinela',
                description: 'Explora o DWH SQL Server, cria views de monitoramento e registra regras de alerta no Sentinela com aprovação explícita.',
                objective: 'Permitir que engenheiros de dados configurem alertas de negócio no Sentinela através de linguagem natural.',
                businessDomain: 'propostas',
                templateId: 'template_sentinela_alert',
                skills: ['search_data_assets', 'generate_sql_view', 'validate_sql', 'create_sentinel_alert', 'send_email_notification'],
                mcps: ['sentinela_sqlserver_mcp'],
                dataProducts: [],
                workflow: [
                    { id: 'rule-s-01', condition: { eventType: 'data.discovered', parameter: 'keyword' }, action: { skillId: 'search_data_assets', label: 'Descobrir dados no DWH', parameters: { database: 'DMDB49' } } },
                    { id: 'rule-s-02', condition: { eventType: 'view.approved', parameter: 'sql' }, action: { skillId: 'generate_sql_view', label: 'Criar view no DMDB49', parameters: { database: 'DMDB49' } } },
                    { id: 'rule-s-03', condition: { eventType: 'rule.approved', parameter: 'insert_sql' }, action: { skillId: 'create_sentinel_alert', label: 'Registrar regra no Sentinela', parameters: { database: 'SENTINELA' } } },
                ],
                status: 'published',
                llmProvider: 'azure-claude-sonnet-4-6',
                createdAt: new Date(Date.now() - 1 * 86400000).toISOString(),
                updatedAt: new Date(Date.now()).toISOString(),
            },
        ];
    }
};
NavriAgentBuilderService = __decorate([
    (0, inversify_1.injectable)(),
    __metadata("design:paramtypes", [])
], NavriAgentBuilderService);
exports.NavriAgentBuilderService = NavriAgentBuilderService;


/***/ },

/***/ "../../../extensions/navri-agent-builder/lib/browser/navri-agent-builder-widget.js"
/*!*****************************************************************************************!*\
  !*** ../../../extensions/navri-agent-builder/lib/browser/navri-agent-builder-widget.js ***!
  \*****************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var NavriAgentBuilderWidget_1;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.NavriAgentBuilderWidget = void 0;
const React = __importStar(__webpack_require__(/*! react */ "../../node_modules/react/index.js"));
const inversify_1 = __webpack_require__(/*! @theia/core/shared/inversify */ "../../node_modules/@theia/core/shared/inversify/index.js");
const react_widget_1 = __webpack_require__(/*! @theia/core/lib/browser/widgets/react-widget */ "../../node_modules/@theia/core/lib/browser/widgets/react-widget.js");
const navri_agent_builder_service_1 = __webpack_require__(/*! ./navri-agent-builder-service */ "../../../extensions/navri-agent-builder/lib/browser/navri-agent-builder-service.js");
const navri_local_catalog_1 = __webpack_require__(/*! ./navri-local-catalog */ "../../../extensions/navri-agent-builder/lib/browser/navri-local-catalog.js");
// ─── Widget (Theia class) ────────────────────────────────────────────────────
let NavriAgentBuilderWidget = NavriAgentBuilderWidget_1 = class NavriAgentBuilderWidget extends react_widget_1.ReactWidget {
    constructor() {
        super(...arguments);
        this.currentView = 'list';
        this.agents = [];
    }
    navriBuilderInit() {
        this.id = NavriAgentBuilderWidget_1.ID;
        this.title.label = NavriAgentBuilderWidget_1.LABEL;
        this.title.caption = 'CVP Agent Builder';
        this.title.closable = true;
        this.title.iconClass = 'navri-builder-icon';
        this.addClass('navri-builder-container');
        this.agents = this.service.loadAgents();
        this.update();
        // Enriquece catálogo de MCPs e agentes com dados reais do backend (async, sem bloquear render)
        Promise.all([
            this.service.refreshMcpsFromApi(),
            this.service.refreshAgentesFromApi(),
        ]).then(() => {
            const backendAgents = this.service.getBackendAgents();
            if (backendAgents.length > 0) {
                const localById = new Map(this.agents.map(a => [a.id, a]));
                for (const ba of backendAgents) {
                    if (!localById.has(ba.id)) { localById.set(ba.id, ba); }
                }
                this.agents = Array.from(localById.values());
            }
            this.update();
        }).catch(() => {});
    }
    saveAgent(agent) {
        const idx = this.agents.findIndex(a => a.id === agent.id);
        if (idx >= 0) {
            this.agents = this.agents.map(a => a.id === agent.id ? agent : a);
        }
        else {
            this.agents = [...this.agents, agent];
        }
        this.service.saveAgents(this.agents);
        this.currentView = 'list';
        this.editingAgentId = undefined;
        this.update();
    }
    deleteAgent(id) {
        const agent = this.agents.find(a => a.id === id);
        const name = agent?.name ?? 'este agente';
        if (!window.confirm(`Excluir "${name}"? Esta ação não pode ser desfeita.`)) {
            return;
        }
        this.agents = this.agents.filter(a => a.id !== id);
        this.service.saveAgents(this.agents);
        this.update();
    }
    startCreate() {
        this.editingAgentId = undefined;
        this.currentView = 'form';
        this.update();
    }
    startEdit(id) {
        this.editingAgentId = id;
        this.currentView = 'form';
        this.update();
    }
    showList() {
        this.currentView = 'list';
        this.editingAgentId = undefined;
        this.update();
    }
    render() {
        var _a;
        const catalog = this.service.getCatalog();
        const deploymentMode = this.service.getDeploymentMode();
        if (this.currentView === 'list') {
            return (React.createElement(AgentListPanel, { agents: this.agents, catalog: catalog, deploymentMode: deploymentMode, onNew: () => this.startCreate(), onEdit: (id) => this.startEdit(id), onDelete: (id) => this.deleteAgent(id) }));
        }
        const initialAgent = this.editingAgentId
            ? this.agents.find(a => a.id === this.editingAgentId)
            : undefined;
        return (React.createElement(AgentFormPanel, { key: (_a = this.editingAgentId) !== null && _a !== void 0 ? _a : '__new__', initialAgent: initialAgent, catalog: catalog, deploymentMode: deploymentMode, onSave: (agent) => this.saveAgent(agent), onBack: () => this.showList() }));
    }
};
NavriAgentBuilderWidget.ID = 'navri-agent-builder';
NavriAgentBuilderWidget.LABEL = 'Agent Builder';
__decorate([
    (0, inversify_1.inject)(navri_agent_builder_service_1.NavriAgentBuilderService),
    __metadata("design:type", navri_agent_builder_service_1.NavriAgentBuilderService)
], NavriAgentBuilderWidget.prototype, "service", void 0);
__decorate([
    (0, inversify_1.postConstruct)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], NavriAgentBuilderWidget.prototype, "navriBuilderInit", null);
NavriAgentBuilderWidget = NavriAgentBuilderWidget_1 = __decorate([
    (0, inversify_1.injectable)()
], NavriAgentBuilderWidget);
exports.NavriAgentBuilderWidget = NavriAgentBuilderWidget;
function AgentListPanel({ agents, catalog, deploymentMode, onNew, onEdit, onDelete }) {
    const [search, setSearch] = React.useState('');
    const filtered = agents.filter(a => a.name.toLowerCase().includes(search.toLowerCase()) ||
        a.businessDomain.toLowerCase().includes(search.toLowerCase()));
    return (React.createElement("div", { className: 'navri-builder-panel' },
        React.createElement("div", { className: 'navri-builder-header' },
            React.createElement("div", { className: 'navri-builder-logo' },
                React.createElement("span", { className: 'navri-builder-logo-mark' }, "\u25C8"),
                React.createElement("div", null,
                    React.createElement("div", { className: 'navri-builder-title' }, "Agent Builder"),
                    React.createElement("div", { className: 'navri-builder-subtitle' }, "CVP Agentic Workspace"))),
            React.createElement("button", { className: 'navri-btn-new', onClick: onNew }, "+ Novo Agente")),
        React.createElement("div", { className: 'navri-mode-badge' },
            React.createElement("span", { className: 'navri-mode-dot' }),
            deploymentMode === 'local_only' ? 'Local First · Sem Control Plane' : 'Control Plane conectado'),
        React.createElement("div", { className: 'navri-search-bar' },
            React.createElement("span", { className: 'navri-search-icon' }, "\u2315"),
            React.createElement("input", { className: 'navri-search-input', placeholder: 'Buscar agentes...', value: search, onChange: e => setSearch(e.target.value) })),
        filtered.length === 0 ? (React.createElement(EmptyAgentState, { onNew: onNew, hasSearch: search.length > 0 })) : (React.createElement("div", { className: 'navri-agent-list' }, filtered.map(agent => (React.createElement(AgentCard, { key: agent.id, agent: agent, catalog: catalog, onEdit: () => onEdit(agent.id), onDelete: () => onDelete(agent.id) })))))));
}
function EmptyAgentState({ onNew, hasSearch }) {
    return (React.createElement("div", { className: 'navri-empty-state' },
        React.createElement("div", { className: 'navri-empty-icon' }, "\u25C8"),
        hasSearch ? (React.createElement("div", { className: 'navri-empty-text' }, "Nenhum agente encontrado.")) : (React.createElement(React.Fragment, null,
            React.createElement("div", { className: 'navri-empty-text' }, "Nenhum agente criado ainda."),
            React.createElement("div", { className: 'navri-empty-sub' }, "Crie seu primeiro agente corporativo."),
            React.createElement("button", { className: 'navri-btn-new', onClick: onNew }, "+ Novo Agente")))));
}
const STATUS_CONFIG = {
    draft: { label: 'Rascunho', cls: 'status-draft' },
    pending_approval: { label: 'Aguardando Aprovação', cls: 'status-pending' },
    approved: { label: 'Aprovado', cls: 'status-approved' },
    published: { label: 'Publicado', cls: 'status-published' },
};
function AgentCard({ agent, catalog, onEdit, onDelete }) {
    var _a, _b;
    const status = STATUS_CONFIG[agent.status];
    const domain = catalog.domains.find(d => d.id === agent.businessDomain);
    const skillNames = agent.skills
        .map(id => { var _a, _b; return (_b = (_a = catalog.skills.find(s => s.id === id)) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : id; })
        .slice(0, 3);
    return (React.createElement("div", { className: `navri-agent-card navri-card-${agent.status}` },
        React.createElement("div", { className: 'navri-card-header' },
            React.createElement("div", { className: 'navri-card-domain-icon' }, (_a = domain === null || domain === void 0 ? void 0 : domain.icon) !== null && _a !== void 0 ? _a : '◈'),
            React.createElement("div", { className: 'navri-card-meta' },
                React.createElement("div", { className: 'navri-card-name' }, agent.name),
                React.createElement("div", { className: 'navri-card-domain' }, (_b = domain === null || domain === void 0 ? void 0 : domain.name) !== null && _b !== void 0 ? _b : agent.businessDomain)),
            React.createElement("span", { className: `navri-status-badge ${status.cls}` }, status.label)),
        React.createElement("div", { className: 'navri-card-desc' }, agent.description),
        React.createElement("div", { className: 'navri-card-tags' },
            skillNames.map(s => (React.createElement("span", { key: s, className: 'navri-tag navri-tag-skill' }, s))),
            agent.skills.length > 3 && (React.createElement("span", { className: 'navri-tag navri-tag-more' },
                "+",
                agent.skills.length - 3)),
            agent.dataProducts.length > 0 && (React.createElement("span", { className: 'navri-tag navri-tag-data' },
                agent.dataProducts.length,
                " produto",
                agent.dataProducts.length > 1 ? 's' : '',
                " de dados"))),
        React.createElement("div", { className: 'navri-card-footer' },
            React.createElement("span", { className: 'navri-card-updated' },
                "Atualizado ",
                formatRelativeDate(agent.updatedAt)),
            React.createElement("div", { className: 'navri-card-actions' },
                React.createElement("button", { className: 'navri-icon-btn', onClick: onEdit, title: 'Editar' }, "\u270E"),
                React.createElement("button", { className: 'navri-icon-btn navri-icon-btn-danger', onClick: onDelete, title: 'Excluir' }, "\u00D7")))));
}
const TAB_DEFS = [
    { id: 'info', label: 'Definição' },
    { id: 'skills', label: 'Capacidades' },
    { id: 'data', label: 'Dados' },
    { id: 'workflow', label: 'Fluxo SE/ENTÃO' },
    { id: 'review', label: 'Revisão' },
];
function AgentFormPanel({ initialAgent, catalog, deploymentMode, onSave, onBack }) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
    const [activeTab, setActiveTab] = React.useState('info');
    const [formData, setFormData] = React.useState({
        name: (_a = initialAgent === null || initialAgent === void 0 ? void 0 : initialAgent.name) !== null && _a !== void 0 ? _a : '',
        description: (_b = initialAgent === null || initialAgent === void 0 ? void 0 : initialAgent.description) !== null && _b !== void 0 ? _b : '',
        objective: (_c = initialAgent === null || initialAgent === void 0 ? void 0 : initialAgent.objective) !== null && _c !== void 0 ? _c : '',
        businessDomain: (_d = initialAgent === null || initialAgent === void 0 ? void 0 : initialAgent.businessDomain) !== null && _d !== void 0 ? _d : '',
        templateId: initialAgent === null || initialAgent === void 0 ? void 0 : initialAgent.templateId,
        skills: (_e = initialAgent === null || initialAgent === void 0 ? void 0 : initialAgent.skills) !== null && _e !== void 0 ? _e : [],
        mcps: (_f = initialAgent === null || initialAgent === void 0 ? void 0 : initialAgent.mcps) !== null && _f !== void 0 ? _f : [],
        dataProducts: (_g = initialAgent === null || initialAgent === void 0 ? void 0 : initialAgent.dataProducts) !== null && _g !== void 0 ? _g : [],
        workflow: (_h = initialAgent === null || initialAgent === void 0 ? void 0 : initialAgent.workflow) !== null && _h !== void 0 ? _h : [],
        status: (_j = initialAgent === null || initialAgent === void 0 ? void 0 : initialAgent.status) !== null && _j !== void 0 ? _j : 'draft',
        llmProvider: (_k = initialAgent === null || initialAgent === void 0 ? void 0 : initialAgent.llmProvider) !== null && _k !== void 0 ? _k : 'mock',
    });
    const update = (patch) => {
        setFormData(d => (Object.assign(Object.assign({}, d), patch)));
    };
    const applyTemplate = (templateId) => {
        const t = catalog.templates.find(tpl => tpl.id === templateId);
        if (!t)
            return;
        setFormData(d => (Object.assign(Object.assign({}, d), { templateId, businessDomain: t.domain || d.businessDomain, description: t.description || d.description, objective: t.objective || d.objective, skills: t.skills.length > 0 ? t.skills : d.skills, mcps: t.mcps.length > 0 ? t.mcps : d.mcps, dataProducts: t.dataProducts.length > 0 ? t.dataProducts : d.dataProducts, workflow: t.workflowExample ? [...t.workflowExample] : d.workflow })));
    };
    const buildAgent = (targetStatus) => {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
        return ({
            id: (_a = initialAgent === null || initialAgent === void 0 ? void 0 : initialAgent.id) !== null && _a !== void 0 ? _a : generateId(),
            name: (_b = formData.name) !== null && _b !== void 0 ? _b : '',
            description: (_c = formData.description) !== null && _c !== void 0 ? _c : '',
            objective: (_d = formData.objective) !== null && _d !== void 0 ? _d : '',
            businessDomain: (_e = formData.businessDomain) !== null && _e !== void 0 ? _e : '',
            templateId: formData.templateId,
            skills: (_f = formData.skills) !== null && _f !== void 0 ? _f : [],
            mcps: (_g = formData.mcps) !== null && _g !== void 0 ? _g : [],
            dataProducts: (_h = formData.dataProducts) !== null && _h !== void 0 ? _h : [],
            workflow: (_j = formData.workflow) !== null && _j !== void 0 ? _j : [],
            status: targetStatus,
            llmProvider: (_k = formData.llmProvider) !== null && _k !== void 0 ? _k : 'mock',
            createdAt: (_l = initialAgent === null || initialAgent === void 0 ? void 0 : initialAgent.createdAt) !== null && _l !== void 0 ? _l : new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        });
    };
    return (React.createElement("div", { className: 'navri-form-panel' },
        React.createElement("div", { className: 'navri-form-topbar' },
            React.createElement("button", { className: 'navri-back-btn', onClick: onBack }, "\u2039 Meus Agentes"),
            React.createElement("h2", { className: 'navri-form-title' }, initialAgent ? 'Editar Agente' : 'Novo Agente'),
            React.createElement("button", { className: 'navri-btn navri-btn-primary', onClick: () => { var _a; return onSave(buildAgent((_a = formData.status) !== null && _a !== void 0 ? _a : 'draft')); } }, "Salvar")),
        React.createElement("div", { className: 'navri-tab-nav' }, TAB_DEFS.map(tab => (React.createElement("button", { key: tab.id, className: `navri-tab-btn ${activeTab === tab.id ? 'active' : ''}`, onClick: () => setActiveTab(tab.id) }, tab.label)))),
        React.createElement("div", { className: 'navri-tab-content' },
            activeTab === 'info' && (React.createElement(InfoTab, { formData: formData, catalog: catalog, onUpdate: update, onApplyTemplate: applyTemplate })),
            activeTab === 'skills' && (React.createElement(SkillsTab, { formData: formData, catalog: catalog, onUpdate: update })),
            activeTab === 'data' && (React.createElement(DataTab, { formData: formData, catalog: catalog, onUpdate: update })),
            activeTab === 'workflow' && (React.createElement(WorkflowTab, { formData: formData, onUpdate: update })),
            activeTab === 'review' && (React.createElement(ReviewTab, { formData: formData, catalog: catalog, deploymentMode: deploymentMode, onSaveAsDraft: () => onSave(buildAgent('draft')), onSubmitApproval: () => onSave(buildAgent('pending_approval')), onApproveLocally: () => onSave(buildAgent('approved')), onPublish: () => onSave(buildAgent('published')) })))));
}
function InfoTab({ formData, catalog, onUpdate, onApplyTemplate }) {
    var _a, _b, _c, _d;
    return (React.createElement("div", { className: 'navri-tab-pane' },
        React.createElement("div", { className: 'navri-form-group' },
            React.createElement("label", { className: 'navri-label' }, "Template (opcional)"),
            React.createElement("select", { className: 'navri-form-select', value: (_a = formData.templateId) !== null && _a !== void 0 ? _a : '', onChange: e => { if (e.target.value)
                    onApplyTemplate(e.target.value); } },
                React.createElement("option", { value: '' }, "Selecionar template..."),
                catalog.templates.map(t => (React.createElement("option", { key: t.id, value: t.id }, t.name)))),
            formData.templateId && (React.createElement("div", { className: 'navri-hint' }, "Template aplicado \u2014 campos preenchidos automaticamente. Voc\u00EA pode edit\u00E1-los."))),
        React.createElement("div", { className: 'navri-form-group' },
            React.createElement("label", { className: 'navri-label' }, "Nome do agente *"),
            React.createElement("input", { className: 'navri-form-input', type: 'text', placeholder: 'Ex: Monitor de Propostas Vencidas', value: (_b = formData.name) !== null && _b !== void 0 ? _b : '', onChange: e => onUpdate({ name: e.target.value }) })),
        React.createElement("div", { className: 'navri-form-group' },
            React.createElement("label", { className: 'navri-label' }, "Descri\u00E7\u00E3o"),
            React.createElement("textarea", { className: 'navri-form-textarea', placeholder: 'Descreva o que este agente faz em linguagem de neg\u00F3cio...', rows: 3, value: (_c = formData.description) !== null && _c !== void 0 ? _c : '', onChange: e => onUpdate({ description: e.target.value }) })),
        React.createElement("div", { className: 'navri-form-group' },
            React.createElement("label", { className: 'navri-label' }, "Objetivo de neg\u00F3cio *"),
            React.createElement("textarea", { className: 'navri-form-textarea', placeholder: 'Qual problema este agente resolve? Qual resultado ele gera?', rows: 3, value: (_d = formData.objective) !== null && _d !== void 0 ? _d : '', onChange: e => onUpdate({ objective: e.target.value }) })),
        React.createElement("div", { className: 'navri-form-group' },
            React.createElement("label", { className: 'navri-label' }, "Dom\u00EDnio de neg\u00F3cio *"),
            React.createElement("div", { className: 'navri-domain-grid' }, catalog.domains.map(domain => (React.createElement("div", { key: domain.id, className: `navri-domain-card ${formData.businessDomain === domain.id ? 'selected' : ''}`, onClick: () => onUpdate({ businessDomain: domain.id }) },
                React.createElement("span", { className: 'navri-domain-icon' }, domain.icon),
                React.createElement("span", { className: 'navri-domain-name' }, domain.name))))))));
}
// ─── Tab: Capacidades ────────────────────────────────────────────────────────
function SkillsTab({ formData, catalog, onUpdate }) {
    var _a;
    const selectedSkills = (_a = formData.skills) !== null && _a !== void 0 ? _a : [];
    const toggleSkill = (id) => {
        onUpdate({
            skills: selectedSkills.includes(id)
                ? selectedSkills.filter(s => s !== id)
                : [...selectedSkills, id]
        });
    };
    return (React.createElement("div", { className: 'navri-tab-pane' },
        React.createElement("div", { className: 'navri-tab-section-header' },
            "Skills dispon\u00EDveis",
            React.createElement("span", { className: 'navri-section-count' },
                selectedSkills.length,
                " selecionadas")),
        React.createElement("div", { className: 'navri-skill-grid' }, catalog.skills.map(skill => {
            const selected = selectedSkills.includes(skill.id);
            return (React.createElement("div", { key: skill.id, className: `navri-skill-card ${selected ? 'selected' : ''}`, onClick: () => toggleSkill(skill.id) },
                React.createElement("div", { className: 'navri-skill-card-top' },
                    React.createElement("span", { className: 'navri-skill-name' }, skill.name),
                    React.createElement("span", { className: `navri-skill-type navri-skill-type-${skill.type}` }, skill.type)),
                React.createElement("div", { className: 'navri-skill-desc' }, skill.description),
                skill.mcpsRequired.length > 0 && (React.createElement("div", { className: 'navri-skill-mcps' },
                    "Requer: ",
                    skill.mcpsRequired.join(', '))),
                selected && React.createElement("div", { className: 'navri-skill-check' }, "\u2713")));
        }))));
}
// ─── Tab: Dados ──────────────────────────────────────────────────────────────
function DataTab({ formData, catalog, onUpdate }) {
    var _a, _b;
    const selectedDPs = (_a = formData.dataProducts) !== null && _a !== void 0 ? _a : [];
    const selectedMCPs = (_b = formData.mcps) !== null && _b !== void 0 ? _b : [];
    const toggleDP = (id) => {
        onUpdate({
            dataProducts: selectedDPs.includes(id)
                ? selectedDPs.filter(d => d !== id)
                : [...selectedDPs, id]
        });
    };
    const toggleMCP = (id) => {
        onUpdate({
            mcps: selectedMCPs.includes(id)
                ? selectedMCPs.filter(m => m !== id)
                : [...selectedMCPs, id]
        });
    };
    return (React.createElement("div", { className: 'navri-tab-pane' },
        React.createElement("div", { className: 'navri-tab-section-header' },
            "Produtos de Dados",
            React.createElement("span", { className: 'navri-section-count' },
                selectedDPs.length,
                " selecionados")),
        React.createElement("div", { className: 'navri-data-list' }, catalog.dataProducts.map(dp => {
            var _a;
            const selected = selectedDPs.includes(dp.id);
            const domain = catalog.domains.find(d => d.id === dp.domain);
            return (React.createElement("div", { key: dp.id, className: `navri-data-card ${selected ? 'selected' : ''}`, onClick: () => toggleDP(dp.id) },
                React.createElement("div", { className: 'navri-data-card-header' },
                    React.createElement("span", { className: 'navri-data-domain-icon' }, (_a = domain === null || domain === void 0 ? void 0 : domain.icon) !== null && _a !== void 0 ? _a : '◈'),
                    React.createElement("span", { className: 'navri-data-name' }, dp.name),
                    selected && React.createElement("span", { className: 'navri-check' }, "\u2713")),
                React.createElement("div", { className: 'navri-data-desc' }, dp.description),
                React.createElement("div", { className: 'navri-data-meta' },
                    "Owner: ",
                    dp.owner,
                    " \u00B7 SLA: ",
                    dp.sla)));
        })),
        React.createElement("div", { className: 'navri-tab-section-header', style: { marginTop: '16px' } },
            "MCP Servers (Conectores)",
            React.createElement("span", { className: 'navri-section-count' },
                selectedMCPs.length,
                " selecionados")),
        React.createElement("div", { className: 'navri-mcp-list' }, catalog.mcps.map(mcp => {
            const selected = selectedMCPs.includes(mcp.id);
            return (React.createElement("div", { key: mcp.id, className: `navri-mcp-card ${selected ? 'selected' : ''}`, onClick: () => toggleMCP(mcp.id) },
                React.createElement("div", { className: 'navri-mcp-card-header' },
                    React.createElement("span", { className: `navri-mcp-status-dot navri-mcp-dot-${mcp.status}` }),
                    React.createElement("span", { className: 'navri-mcp-name' }, mcp.name),
                    React.createElement("span", { className: 'navri-mcp-status-label' }, mcp.status),
                    selected && React.createElement("span", { className: 'navri-check' }, "\u2713")),
                React.createElement("div", { className: 'navri-mcp-desc' }, mcp.description)));
        }))));
}
// ─── Tab: Workflow SE/ENTÃO ──────────────────────────────────────────────────
function WorkflowTab({ formData, onUpdate }) {
    var _a;
    const rules = (_a = formData.workflow) !== null && _a !== void 0 ? _a : [];
    const addRule = () => {
        onUpdate({
            workflow: [
                ...rules,
                {
                    id: generateId(),
                    condition: { eventType: '', parameter: '' },
                    action: { skillId: '', label: '', parameters: {} },
                },
            ]
        });
    };
    const updateRule = (id, rule) => {
        onUpdate({ workflow: rules.map(r => r.id === id ? rule : r) });
    };
    const removeRule = (id) => {
        onUpdate({ workflow: rules.filter(r => r.id !== id) });
    };
    return (React.createElement("div", { className: 'navri-tab-pane' },
        React.createElement("div", { className: 'navri-workflow-header' },
            React.createElement("div", null,
                React.createElement("div", { className: 'navri-tab-section-header', style: { marginBottom: 2 } }, "Regras de Automa\u00E7\u00E3o"),
                React.createElement("div", { className: 'navri-hint' }, "Defina o que o agente deve fazer quando determinados eventos ocorrem.")),
            React.createElement("button", { className: 'navri-btn-outline', onClick: addRule }, "+ Adicionar Regra")),
        rules.length === 0 ? (React.createElement("div", { className: 'navri-empty-workflow' },
            React.createElement("div", { className: 'navri-empty-workflow-icon' }, "\u26A1"),
            React.createElement("div", null, "Nenhuma regra definida ainda."),
            React.createElement("div", { className: 'navri-hint' }, "Clique em \"+ Adicionar Regra\" para criar um fluxo SE/ENT\u00C3O."),
            React.createElement("button", { className: 'navri-btn-outline', style: { marginTop: 12 }, onClick: addRule }, "+ Adicionar primeira regra"))) : (React.createElement("div", { className: 'navri-rules-list' }, rules.map((rule, idx) => (React.createElement(WorkflowRuleCard, { key: rule.id, rule: rule, ruleNumber: idx + 1, onChange: (r) => updateRule(rule.id, r), onRemove: () => removeRule(rule.id) })))))));
}
function WorkflowRuleCard({ rule, ruleNumber, onChange, onRemove }) {
    var _a;
    const selectedEvent = navri_local_catalog_1.WORKFLOW_EVENTS.find(ev => ev.id === rule.condition.eventType);
    const updateConditionEvent = (eventType) => {
        onChange(Object.assign(Object.assign({}, rule), { condition: { eventType, parameter: '' } }));
    };
    const updateConditionParam = (parameter) => {
        onChange(Object.assign(Object.assign({}, rule), { condition: Object.assign(Object.assign({}, rule.condition), { parameter }) }));
    };
    const updateAction = (skillId) => {
        var _a;
        const actionDef = navri_local_catalog_1.WORKFLOW_ACTIONS.find(a => a.skillId === skillId);
        onChange(Object.assign(Object.assign({}, rule), { action: { skillId, label: (_a = actionDef === null || actionDef === void 0 ? void 0 : actionDef.label) !== null && _a !== void 0 ? _a : skillId, parameters: {} } }));
    };
    return (React.createElement("div", { className: 'navri-rule-card' },
        React.createElement("div", { className: 'navri-rule-header' },
            React.createElement("span", { className: 'navri-rule-number' },
                "Regra ",
                ruleNumber),
            React.createElement("button", { className: 'navri-rule-remove', onClick: onRemove, title: 'Remover regra' }, "\u00D7")),
        React.createElement("div", { className: 'navri-rule-row' },
            React.createElement("span", { className: 'navri-rule-keyword' }, "SE"),
            React.createElement("select", { className: 'navri-form-select navri-select-grow', value: rule.condition.eventType, onChange: e => updateConditionEvent(e.target.value) },
                React.createElement("option", { value: '' }, "Selecionar evento de neg\u00F3cio..."),
                navri_local_catalog_1.WORKFLOW_EVENTS.map(ev => (React.createElement("option", { key: ev.id, value: ev.id }, ev.label)))),
            (selectedEvent === null || selectedEvent === void 0 ? void 0 : selectedEvent.hasParam) && (React.createElement(React.Fragment, null,
                React.createElement("input", { className: 'navri-form-input navri-input-short', type: 'number', min: '1', placeholder: 'N', value: (_a = rule.condition.parameter) !== null && _a !== void 0 ? _a : '', onChange: e => updateConditionParam(e.target.value) }),
                React.createElement("span", { className: 'navri-rule-unit' }, selectedEvent.paramUnit)))),
        React.createElement("div", { className: 'navri-rule-row' },
            React.createElement("span", { className: 'navri-rule-keyword' }, "ENT\u00C3O"),
            React.createElement("select", { className: 'navri-form-select navri-select-grow', value: rule.action.skillId, onChange: e => updateAction(e.target.value) },
                React.createElement("option", { value: '' }, "Selecionar a\u00E7\u00E3o..."),
                navri_local_catalog_1.WORKFLOW_ACTIONS.map(ac => (React.createElement("option", { key: ac.skillId, value: ac.skillId }, ac.label)))))));
}
function ReviewTab({ formData, catalog, deploymentMode, onSaveAsDraft, onSubmitApproval, onApproveLocally, onPublish }) {
    var _a, _b, _c, _d, _e, _f;
    const domain = catalog.domains.find(d => d.id === formData.businessDomain);
    const skills = ((_a = formData.skills) !== null && _a !== void 0 ? _a : []).map(id => { var _a, _b; return (_b = (_a = catalog.skills.find(s => s.id === id)) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : id; });
    const mcps = ((_b = formData.mcps) !== null && _b !== void 0 ? _b : []).map(id => { var _a, _b; return (_b = (_a = catalog.mcps.find(m => m.id === id)) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : id; });
    const dps = ((_c = formData.dataProducts) !== null && _c !== void 0 ? _c : []).map(id => { var _a, _b; return (_b = (_a = catalog.dataProducts.find(d => d.id === id)) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : id; });
    const rules = (_d = formData.workflow) !== null && _d !== void 0 ? _d : [];
    const status = (_e = formData.status) !== null && _e !== void 0 ? _e : 'draft';
    return (React.createElement("div", { className: 'navri-tab-pane' },
        React.createElement("div", { className: 'navri-review-header' },
            React.createElement("span", { className: `navri-status-badge ${STATUS_CONFIG[status].cls}` }, STATUS_CONFIG[status].label),
            deploymentMode === 'local_only' && (React.createElement("span", { className: 'navri-local-badge' }, "Local Only"))),
        React.createElement("div", { className: 'navri-review-sections' },
            React.createElement(ReviewRow, { label: 'Nome', value: formData.name || '—' }),
            React.createElement(ReviewRow, { label: 'Dom\u00EDnio', value: domain ? `${domain.icon} ${domain.name}` : (formData.businessDomain || '—') }),
            React.createElement(ReviewRow, { label: 'Objetivo', value: formData.objective || '—' }),
            React.createElement(ReviewRow, { label: 'Provider LLM', value: (_f = formData.llmProvider) !== null && _f !== void 0 ? _f : 'mock' }),
            React.createElement(ReviewRow, { label: 'Skills', value: skills.length > 0 ? skills.join(', ') : 'Nenhuma' }),
            React.createElement(ReviewRow, { label: 'MCPs', value: mcps.length > 0 ? mcps.join(', ') : 'Nenhum' }),
            React.createElement(ReviewRow, { label: 'Produtos de Dados', value: dps.length > 0 ? dps.join(', ') : 'Nenhum' }),
            React.createElement(ReviewRow, { label: 'Regras de Fluxo', value: `${rules.length} regra(s)` })),
        React.createElement("div", { className: 'navri-review-actions' },
            React.createElement("button", { className: 'navri-btn', onClick: onSaveAsDraft }, "Salvar Rascunho"),
            (status === 'draft') && (React.createElement("button", { className: 'navri-btn navri-btn-primary', onClick: onSubmitApproval }, "Enviar para Aprova\u00E7\u00E3o")),
            (status === 'pending_approval') && (React.createElement("button", { className: 'navri-btn navri-btn-primary', onClick: onApproveLocally }, "Aprovar Localmente")),
            (status === 'approved') && (React.createElement("button", { className: 'navri-btn navri-btn-accent', onClick: onPublish }, "Publicar Agente"))),
        deploymentMode === 'local_only' && (React.createElement("div", { className: 'navri-review-note' },
            "Modo ",
            React.createElement("strong", null, "Local First"),
            ": agente salvo localmente. O Control Plane ser\u00E1 sincronizado quando dispon\u00EDvel."))));
}
function ReviewRow({ label, value }) {
    return (React.createElement("div", { className: 'navri-review-row' },
        React.createElement("span", { className: 'navri-review-label' }, label),
        React.createElement("span", { className: 'navri-review-value' }, value)));
}
// ─── Helpers ─────────────────────────────────────────────────────────────────
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
}
function formatRelativeDate(iso) {
    const diff = Date.now() - new Date(iso).getTime();
    const days = Math.floor(diff / 86400000);
    if (days === 0)
        return 'hoje';
    if (days === 1)
        return 'ontem';
    if (days < 7)
        return `há ${days} dias`;
    return new Date(iso).toLocaleDateString('pt-BR');
}


/***/ },

/***/ "../../../extensions/navri-agent-builder/lib/browser/navri-local-catalog.js"
/*!**********************************************************************************!*\
  !*** ../../../extensions/navri-agent-builder/lib/browser/navri-local-catalog.js ***!
  \**********************************************************************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.WORKFLOW_ACTIONS = exports.WORKFLOW_EVENTS = exports.LOCAL_CATALOG = void 0;
// ─── Catálogo Local Navri ─────────────────────────────────────────────────────
// Usado em deploymentMode = 'local_only' ou quando o backend não está disponível.
// Contexto inicial: piloto CVP (seguradora).
exports.LOCAL_CATALOG = {
    skills: [
        {
            id: 'search_data_assets',
            name: 'Search Data Assets',
            description: 'Busca e descobre ativos de dados por nome, domínio ou critério semântico',
            type: 'discovery',
            inputs: ['query', 'domain'],
            outputs: ['assets', 'schema', 'sample'],
            mcpsRequired: ['sql_server_mcp'],
        },
        {
            id: 'analyze_business_document',
            name: 'Analyze Business Document',
            description: 'Analisa documentos de negócio (PDFs, DOCs) e extrai informações estruturadas',
            type: 'analysis',
            inputs: ['document_path', 'extraction_schema'],
            outputs: ['extracted_data', 'confidence'],
            mcpsRequired: ['document_reader_mcp'],
        },
        {
            id: 'suggest_business_domain',
            name: 'Suggest Business Domain',
            description: 'Sugere o domínio de negócio mais adequado para um dado ou entidade',
            type: 'analysis',
            inputs: ['entity_name', 'context'],
            outputs: ['domain', 'reasoning'],
            mcpsRequired: [],
        },
        {
            id: 'generate_sql_view',
            name: 'Generate SQL View',
            description: 'Gera views SQL otimizadas a partir de requisitos em linguagem natural',
            type: 'query',
            inputs: ['requirement', 'schema'],
            outputs: ['sql', 'explanation'],
            mcpsRequired: ['sql_server_mcp'],
        },
        {
            id: 'validate_sql',
            name: 'Validate SQL',
            description: 'Valida sintaxe e semântica de queries SQL antes da execução',
            type: 'query',
            inputs: ['sql', 'schema'],
            outputs: ['valid', 'errors', 'suggestions'],
            mcpsRequired: ['sql_server_mcp'],
        },
        {
            id: 'create_sentinel_alert',
            name: 'Create Sentinel Alert',
            description: 'Cria alertas e regras de monitoramento no Azure Sentinel ou sistema local',
            type: 'alert',
            inputs: ['rule_name', 'condition', 'severity'],
            outputs: ['alert_id', 'status'],
            mcpsRequired: ['sentinel_mcp'],
        },
        {
            id: 'send_email_notification',
            name: 'Send Email Notification',
            description: 'Envia notificações por email para stakeholders configurados',
            type: 'notification',
            inputs: ['recipient', 'subject', 'body'],
            outputs: ['sent', 'message_id'],
            mcpsRequired: [],
        },
        {
            id: 'generate_documentation',
            name: 'Generate Documentation',
            description: 'Gera documentação técnica e de negócio em Markdown ou PDF',
            type: 'report',
            inputs: ['subject', 'format', 'context'],
            outputs: ['document', 'summary'],
            mcpsRequired: ['filesystem_mcp'],
        },
    ],
    mcps: [
        {
            id: 'sql_server_mcp',
            name: 'SQL Server MCP',
            description: 'Acesso a bancos SQL Server corporativos (leitura e execução controlada)',
            endpoint: 'mcp://localhost:3010',
            status: 'simulated',
            capabilities: ['query', 'schema', 'explain', 'validate'],
        },
        {
            id: 'filesystem_mcp',
            name: 'Filesystem MCP',
            description: 'Acesso controlado ao sistema de arquivos local e drives de rede',
            endpoint: 'mcp://localhost:3011',
            status: 'simulated',
            capabilities: ['read', 'write', 'list', 'watch'],
        },
        {
            id: 'document_reader_mcp',
            name: 'Document Reader MCP',
            description: 'Leitura e extração de conteúdo de PDFs, Word e planilhas',
            endpoint: 'mcp://localhost:3012',
            status: 'simulated',
            capabilities: ['read_pdf', 'read_docx', 'read_xlsx', 'extract_tables'],
        },
        {
            id: 'sentinel_mcp',
            name: 'Sentinel MCP',
            description: 'Integração com Azure Sentinel para criação de alertas e monitoramento',
            endpoint: 'mcp://localhost:3013',
            status: 'disconnected',
            capabilities: ['create_alert', 'list_incidents', 'update_alert'],
        },
    ],
    templates: [
        {
            id: 'template_sentinela_alert',
            name: 'Configurador de Alertas Sentinela',
            description: 'Agente especialista no sistema Sentinela — explora o DWH, cria views de monitoramento e registra regras de alerta com aprovação explícita.',
            objective: 'Permitir que engenheiros de dados configurem alertas de monitoramento de negócio no Sentinela através de linguagem natural, sem precisar escrever SQL manualmente.',
            domain: 'propostas',
            skills: ['search_data_assets', 'generate_sql_view', 'validate_sql', 'create_sentinel_alert', 'send_email_notification'],
            mcps: ['sentinela_sqlserver_mcp'],
            dataProducts: [],
            workflowExample: [
                { id: 'rule-01', condition: { eventType: 'data.discovered', parameter: 'keyword' }, action: { skillId: 'search_data_assets', label: 'Descobrir dados', parameters: { database: 'DMDB49' } } },
                { id: 'rule-02', condition: { eventType: 'view.approved', parameter: 'sql' }, action: { skillId: 'generate_sql_view', label: 'Criar view no DMDB49', parameters: { database: 'DMDB49' } } },
                { id: 'rule-03', condition: { eventType: 'rule.approved', parameter: 'insert_sql' }, action: { skillId: 'create_sentinel_alert', label: 'Registrar regra no Sentinela', parameters: { database: 'SENTINELA' } } },
            ],
        },
        {
            id: 'template_proposal_monitor',
            name: 'Monitoramento de Propostas',
            description: 'Agente que monitora o ciclo de vida de propostas e dispara ações automáticas',
            objective: 'Garantir que nenhuma proposta emitida fique sem acompanhamento, gerando alertas e notificações automaticamente.',
            domain: 'propostas',
            skills: ['search_data_assets', 'create_sentinel_alert', 'send_email_notification'],
            mcps: ['sql_server_mcp', 'sentinel_mcp'],
            dataProducts: ['dp_proposta'],
            workflowExample: [
                {
                    id: 'rule-01',
                    condition: { eventType: 'proposal.not_paid', parameter: '5' },
                    action: { skillId: 'create_sentinel_alert', label: 'Criar alerta', parameters: { severity: 'medium' } },
                },
                {
                    id: 'rule-02',
                    condition: { eventType: 'proposal.not_paid', parameter: '10' },
                    action: { skillId: 'send_email_notification', label: 'Enviar email', parameters: { recipient: 'gestor@cvp.com.br' } },
                },
            ],
        },
        {
            id: 'template_payment_monitor',
            name: 'Monitoramento de Pagamentos',
            description: 'Agente que rastreia pagamentos e identifica anomalias ou atrasos',
            objective: 'Identificar pagamentos em atraso ou com anomalias e notificar as equipes responsáveis.',
            domain: 'pagamentos',
            skills: ['search_data_assets', 'send_email_notification', 'generate_documentation'],
            mcps: ['sql_server_mcp'],
            dataProducts: ['dp_pagamento', 'dp_proposta'],
        },
        {
            id: 'template_data_quality',
            name: 'Análise de Qualidade de Dados',
            description: 'Agente que perfilha e valida qualidade de datasets críticos',
            objective: 'Garantir integridade e qualidade dos dados antes de uso em análises e relatórios.',
            domain: 'propostas',
            skills: ['search_data_assets', 'validate_sql', 'generate_documentation'],
            mcps: ['sql_server_mcp', 'filesystem_mcp'],
            dataProducts: [],
        },
        {
            id: 'template_data_product',
            name: 'Criação de Produto de Dados',
            description: 'Agente que auxilia na criação e documentação de novos produtos de dados',
            objective: 'Automatizar a geração de SQL views, documentação e catalogação de novos produtos de dados.',
            domain: 'propostas',
            skills: ['generate_sql_view', 'validate_sql', 'generate_documentation', 'suggest_business_domain'],
            mcps: ['sql_server_mcp', 'filesystem_mcp'],
            dataProducts: [],
        },
    ],
    domains: [
        {
            id: 'propostas',
            name: 'Propostas',
            description: 'Ciclo de vida de propostas de seguro: emissão, status, renovação',
            icon: '📋',
            dataProducts: ['dp_proposta'],
        },
        {
            id: 'pagamentos',
            name: 'Pagamentos',
            description: 'Gestão de pagamentos, cobranças e conciliação financeira',
            icon: '💳',
            dataProducts: ['dp_pagamento'],
        },
        {
            id: 'clientes',
            name: 'Clientes',
            description: 'Cadastro, perfil e histórico de clientes e corretores',
            icon: '👥',
            dataProducts: ['dp_cliente'],
        },
        {
            id: 'sinistros',
            name: 'Sinistros',
            description: 'Abertura, tramitação e liquidação de sinistros',
            icon: '⚠️',
            dataProducts: ['dp_sinistro'],
        },
    ],
    dataProducts: [
        {
            id: 'dp_proposta',
            name: 'Produto de Dados — Proposta',
            description: 'Dataset consolidado de propostas com status, valores e datas do ciclo de vida',
            domain: 'propostas',
            tables: ['dbo.Proposta', 'dbo.PropostaStatus', 'dbo.PropostaCobertura'],
            owner: 'Squads Subscrição',
            sla: '99.5% disponibilidade, atualização em 15min',
        },
        {
            id: 'dp_pagamento',
            name: 'Produto de Dados — Pagamento',
            description: 'Dataset de pagamentos, parcelas e status de cobrança',
            domain: 'pagamentos',
            tables: ['dbo.Pagamento', 'dbo.Parcela', 'dbo.StatusCobranca'],
            owner: 'Squad Financeiro',
            sla: '99.9% disponibilidade, atualização em 5min',
        },
        {
            id: 'dp_cliente',
            name: 'Produto de Dados — Cliente',
            description: 'Perfil completo de clientes com dados cadastrais, histórico e segmentação',
            domain: 'clientes',
            tables: ['dbo.Cliente', 'dbo.Endereco', 'dbo.ContatoCliente'],
            owner: 'Squad CRM',
            sla: '99% disponibilidade, atualização diária',
        },
        {
            id: 'dp_sinistro',
            name: 'Produto de Dados — Sinistro',
            description: 'Dataset de sinistros com tramitação, documentos e liquidação',
            domain: 'sinistros',
            tables: ['dbo.Sinistro', 'dbo.TramitacaoSinistro', 'dbo.LiquidacaoSinistro'],
            owner: 'Squad Sinistros',
            sla: '99% disponibilidade, atualização em 30min',
        },
    ],
};
// ─── Workflow Events & Actions ────────────────────────────────────────────────
exports.WORKFLOW_EVENTS = [
    { id: 'proposal.emitted', label: 'Proposta emitida', domain: 'propostas' },
    { id: 'proposal.not_paid', label: 'Proposta não paga em', domain: 'propostas', hasParam: true, paramLabel: '', paramUnit: 'dias' },
    { id: 'proposal.cancelled', label: 'Proposta cancelada', domain: 'propostas' },
    { id: 'payment.received', label: 'Pagamento recebido', domain: 'pagamentos' },
    { id: 'payment.overdue', label: 'Pagamento em atraso há', domain: 'pagamentos', hasParam: true, paramLabel: '', paramUnit: 'dias' },
    { id: 'payment.anomaly', label: 'Anomalia de pagamento detectada', domain: 'pagamentos' },
    { id: 'customer.created', label: 'Cliente cadastrado', domain: 'clientes' },
    { id: 'customer.updated', label: 'Dados de cliente alterados', domain: 'clientes' },
    { id: 'claim.opened', label: 'Sinistro aberto', domain: 'sinistros' },
    { id: 'claim.pending', label: 'Sinistro pendente há', domain: 'sinistros', hasParam: true, paramLabel: '', paramUnit: 'dias' },
    { id: 'data.quality_issue', label: 'Problema de qualidade de dados detectado', domain: 'propostas' },
];
exports.WORKFLOW_ACTIONS = [
    { id: 'create_alert', label: 'Criar alerta de monitoramento', skillId: 'create_sentinel_alert' },
    { id: 'send_email', label: 'Enviar email de notificação', skillId: 'send_email_notification' },
    { id: 'generate_report', label: 'Gerar relatório automático', skillId: 'generate_documentation' },
    { id: 'query_data', label: 'Consultar dados relacionados', skillId: 'search_data_assets' },
    { id: 'analyze_doc', label: 'Analisar documentos do caso', skillId: 'analyze_business_document' },
];


/***/ },

/***/ "../../../extensions/navri-agent-builder/lib/common/navri-control-plane.js"
/*!*********************************************************************************!*\
  !*** ../../../extensions/navri-agent-builder/lib/common/navri-control-plane.js ***!
  \*********************************************************************************/
(__unused_webpack_module, exports) {


/**
 * Interface desacoplada para o Navri Control Plane.
 *
 * No MVP (local_only): LocalNavriControlPlaneClient usa catálogo local.
 * No futuro (control_plane_enabled): HttpNavriControlPlaneClient
 * consumirá o SaaS externo — sem alterar nenhum outro código.
 */
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.HttpNavriControlPlaneClient = exports.LocalNavriControlPlaneClient = void 0;
// ─── LocalNavriControlPlaneClient ────────────────────────────────────────────
// Serve o catálogo local. Não faz chamadas externas.
// Usado quando deploymentMode = 'local_only'.
class LocalNavriControlPlaneClient {
    constructor(catalog) {
        this.catalog = catalog;
    }
    async getSkills() {
        return this.catalog.skills;
    }
    async getMcps() {
        return this.catalog.mcps;
    }
    async getTemplates() {
        return this.catalog.templates;
    }
    async getBusinessDomains() {
        return this.catalog.domains;
    }
    async getDataProducts() {
        return this.catalog.dataProducts;
    }
    async validateLicense() {
        return {
            valid: true,
            type: 'development',
            message: 'Modo local – sem validação de licença externa',
        };
    }
    async sendHeartbeat() {
        return {
            accepted: false,
            nextHeartbeatIn: 0,
            message: 'Modo local – heartbeat não enviado',
        };
    }
    async sendTelemetryEvent(_event) {
        // No local_only mode, telemetry is not sent externally.
    }
}
exports.LocalNavriControlPlaneClient = LocalNavriControlPlaneClient;
// ─── HttpNavriControlPlaneClient ─────────────────────────────────────────────
// Fase 2: consumirá o Navri Control Plane SaaS.
// NÃO implementado no MVP — interface preparada para expansão.
class HttpNavriControlPlaneClient {
    constructor(baseUrl, licenseKey) {
        this.baseUrl = baseUrl;
        this.licenseKey = licenseKey;
    }
    async get(path) {
        const res = await fetch(`${this.baseUrl}${path}`, {
            headers: { 'X-License-Key': this.licenseKey }
        });
        if (!res.ok)
            throw new Error(`Control Plane error: ${res.status}`);
        return res.json();
    }
    async getSkills() {
        return this.get('/v1/skills');
    }
    async getMcps() {
        return this.get('/v1/mcps');
    }
    async getTemplates() {
        return this.get('/v1/templates');
    }
    async getBusinessDomains() {
        return this.get('/v1/business-domains');
    }
    async getDataProducts() {
        return this.get('/v1/data-products');
    }
    async validateLicense() {
        return this.get('/v1/license/validate');
    }
    async sendHeartbeat() {
        const res = await fetch(`${this.baseUrl}/v1/heartbeat`, {
            method: 'POST',
            headers: { 'X-License-Key': this.licenseKey }
        });
        return res.json();
    }
    async sendTelemetryEvent(event) {
        await fetch(`${this.baseUrl}/v1/telemetry`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-License-Key': this.licenseKey },
            body: JSON.stringify(event),
        });
    }
}
exports.HttpNavriControlPlaneClient = HttpNavriControlPlaneClient;


/***/ },

/***/ "../../../extensions/navri-agent-builder/src/browser/style/navri-agent-builder.css"
/*!*****************************************************************************************!*\
  !*** ../../../extensions/navri-agent-builder/src/browser/style/navri-agent-builder.css ***!
  \*****************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _theia_app_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../../../theia-app/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _theia_app_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_theia_app_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _theia_app_node_modules_css_loader_dist_cjs_js_navri_agent_builder_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../../../theia-app/node_modules/css-loader/dist/cjs.js!./navri-agent-builder.css */ "../../node_modules/css-loader/dist/cjs.js!../../../extensions/navri-agent-builder/src/browser/style/navri-agent-builder.css");

            

var options = {};

options.insert = "head";
options.singleton = false;

var update = _theia_app_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_theia_app_node_modules_css_loader_dist_cjs_js_navri_agent_builder_css__WEBPACK_IMPORTED_MODULE_1__["default"], options);



/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_theia_app_node_modules_css_loader_dist_cjs_js_navri_agent_builder_css__WEBPACK_IMPORTED_MODULE_1__["default"].locals || {});

/***/ }

}]);
//# sourceMappingURL=extensions_navri-agent-builder_lib_browser_navri-agent-builder-frontend-module_js.js.map