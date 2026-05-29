"use strict";
(self["webpackChunktheia_ide_electron_app"] = self["webpackChunktheia_ide_electron_app"] || []).push([["extensions_navri-agentic-panel_lib_browser_navri-frontend-module_js"],{

/***/ "../../node_modules/css-loader/dist/cjs.js!../../../extensions/navri-agentic-panel/src/browser/style/navri-panel.css"
/*!***************************************************************************************************************************!*\
  !*** ../../node_modules/css-loader/dist/cjs.js!../../../extensions/navri-agentic-panel/src/browser/style/navri-panel.css ***!
  \***************************************************************************************************************************/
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
___CSS_LOADER_EXPORT___.push([module.id, `/* ─── Navri Panel Icon (sidebar tab) ────────────────────────────────────── */
.navri-panel-icon::before {
    content: '◈';
    font-size: 16px;
    font-style: normal;
}

/* ─── Root container ────────────────────────────────────────────────────── */
.navri-panel {
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow-y: auto;
    overflow-x: hidden;
    background: var(--theia-sideBar-background, #1e1e1e);
    color: var(--theia-foreground, #cccccc);
    font-size: 12px;
    font-family: var(--theia-font-family, 'Segoe UI', sans-serif);
}

/* ─── Header / Logo ─────────────────────────────────────────────────────── */
.navri-header {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px 12px 12px;
    border-bottom: 1px solid var(--theia-panel-border, #333);
    background: linear-gradient(135deg, #0f1923 0%, #1a2332 100%);
    flex-shrink: 0;
}

.navri-logo-mark {
    font-size: 28px;
    color: #4fc3f7;
    line-height: 1;
    text-shadow: 0 0 12px rgba(79, 195, 247, 0.5);
}

.navri-logo-text {
    display: flex;
    flex-direction: column;
}

.navri-logo-name {
    font-size: 15px;
    font-weight: 700;
    color: #e8f4fd;
    letter-spacing: 0.5px;
}

.navri-logo-tagline {
    font-size: 10px;
    color: #78909c;
    letter-spacing: 0.8px;
    text-transform: uppercase;
}

/* ─── License Badge ─────────────────────────────────────────────────────── */
.navri-license-badge {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 5px 12px;
    font-size: 11px;
    border-bottom: 1px solid var(--theia-panel-border, #333);
    flex-shrink: 0;
}

.navri-license-valid {
    background: rgba(76, 175, 80, 0.12);
    color: #81c784;
}

.navri-license-invalid {
    background: rgba(244, 67, 54, 0.12);
    color: #e57373;
}

.navri-license-icon {
    font-weight: 700;
}

.navri-license-type {
    font-weight: 600;
    letter-spacing: 0.5px;
}

.navri-license-expiry {
    margin-left: auto;
    opacity: 0.7;
}

/* ─── Status Message ────────────────────────────────────────────────────── */
.navri-status {
    padding: 5px 12px;
    font-size: 11px;
    border-bottom: 1px solid var(--theia-panel-border, #333);
    flex-shrink: 0;
}

.navri-status-info {
    background: rgba(33, 150, 243, 0.1);
    color: #64b5f6;
}

.navri-status-success {
    background: rgba(76, 175, 80, 0.1);
    color: #81c784;
}

.navri-status-error {
    background: rgba(244, 67, 54, 0.1);
    color: #e57373;
}

/* ─── Loading ───────────────────────────────────────────────────────────── */
.navri-loading {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 16px 12px;
    color: var(--theia-descriptionForeground, #888);
    font-size: 12px;
}

.navri-spinner {
    display: inline-block;
    width: 12px;
    height: 12px;
    border: 2px solid rgba(79, 195, 247, 0.2);
    border-top-color: #4fc3f7;
    border-radius: 50%;
    animation: navri-spin 0.8s linear infinite;
}

@keyframes navri-spin {
    to { transform: rotate(360deg); }
}

/* ─── Sections ──────────────────────────────────────────────────────────── */
.navri-sections {
    flex: 1;
    overflow-y: auto;
}

.navri-section {
    border-bottom: 1px solid var(--theia-panel-border, #2a2a2a);
}

.navri-section-header {
    display: flex;
    align-items: center;
    gap: 6px;
    width: 100%;
    padding: 7px 12px;
    background: transparent;
    border: none;
    color: var(--theia-sideBarSectionHeader-foreground, #bbb);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.8px;
    text-transform: uppercase;
    cursor: pointer;
    text-align: left;
}

.navri-section-header:hover {
    background: var(--theia-list-hoverBackground, rgba(255,255,255,0.04));
}

.navri-section-chevron {
    font-size: 9px;
    opacity: 0.6;
    width: 10px;
    flex-shrink: 0;
}

.navri-section-title {
    flex: 1;
}

.navri-section-count {
    background: var(--theia-badge-background, #4d4d4d);
    color: var(--theia-badge-foreground, #ccc);
    border-radius: 10px;
    padding: 1px 6px;
    font-size: 10px;
    font-weight: 600;
}

/* ─── List Items ────────────────────────────────────────────────────────── */
.navri-list {
    list-style: none;
    margin: 0;
    padding: 0 0 4px;
}

.navri-list-item {
    display: flex;
    align-items: center;
    padding: 4px 12px 4px 24px;
    gap: 6px;
    cursor: default;
}

.navri-list-item:hover {
    background: var(--theia-list-hoverBackground, rgba(255,255,255,0.04));
}

.navri-item-name {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--theia-foreground, #ccc);
}

.navri-item-badge {
    font-size: 10px;
    padding: 1px 6px;
    border-radius: 3px;
    flex-shrink: 0;
    text-transform: lowercase;
}

.navri-badge-success {
    background: rgba(76, 175, 80, 0.2);
    color: #81c784;
}

.navri-badge-error {
    background: rgba(244, 67, 54, 0.18);
    color: #e57373;
}

.navri-badge-neutral {
    background: rgba(255, 255, 255, 0.07);
    color: #90a4ae;
}

/* ─── Action Buttons ────────────────────────────────────────────────────── */
.navri-actions {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px;
    border-top: 1px solid var(--theia-panel-border, #333);
    flex-shrink: 0;
}

.navri-btn {
    padding: 6px 10px;
    border: 1px solid var(--theia-button-secondaryBorder, #555);
    border-radius: 3px;
    background: var(--theia-button-secondaryBackground, #3a3a3a);
    color: var(--theia-button-secondaryForeground, #ccc);
    font-size: 12px;
    cursor: pointer;
    text-align: center;
    transition: background 0.15s, border-color 0.15s;
}

.navri-btn:hover {
    background: var(--theia-button-secondaryHoverBackground, #484848);
    border-color: #777;
}

.navri-btn-primary {
    background: var(--theia-button-background, #0e639c);
    border-color: var(--theia-button-background, #0e639c);
    color: var(--theia-button-foreground, #fff);
}

.navri-btn-primary:hover {
    background: var(--theia-button-hoverBackground, #1177bb);
    border-color: var(--theia-button-hoverBackground, #1177bb);
}

.navri-btn-accent {
    background: rgba(79, 195, 247, 0.15);
    border-color: rgba(79, 195, 247, 0.4);
    color: #4fc3f7;
}

.navri-btn-accent:hover {
    background: rgba(79, 195, 247, 0.25);
    border-color: #4fc3f7;
}

/* ─── MCP Detail Panel ──────────────────────────────────────────────────── */
.navri-mcp-row { cursor: pointer; }
.navri-mcp-row:hover { background: var(--theia-list-hoverBackground, rgba(255,255,255,0.04)); }
.navri-mcp-row-selected { background: var(--theia-list-activeSelectionBackground, rgba(255,255,255,0.06)); }
.navri-mcp-chevron { margin-left: auto; font-size: 9px; opacity: 0.5; padding-left: 6px; }
.navri-mcp-detail {
    background: var(--theia-editor-background, #1e1e1e);
    border-left: 2px solid var(--theia-focusBorder, #007acc);
    margin: 0 8px 4px 24px;
    padding: 8px 10px;
    border-radius: 0 4px 4px 0;
}
.navri-mcp-detail-row { display: flex; flex-direction: column; margin-bottom: 6px; }
.navri-mcp-detail-row:last-child { margin-bottom: 0; }
.navri-mcp-detail-label { font-size: 9px; text-transform: uppercase; letter-spacing: 0.5px; opacity: 0.5; margin-bottom: 2px; }
.navri-mcp-detail-value { font-size: 11px; opacity: 0.9; word-break: break-all; }
.navri-mcp-detail-code { font-family: monospace; font-size: 10px; background: rgba(255,255,255,0.05); padding: 2px 4px; border-radius: 3px; }
.navri-mcp-caps-list { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 2px; }
.navri-mcp-cap-tag { font-size: 10px; padding: 1px 6px; border-radius: 3px; background: rgba(0,122,204,0.2); color: var(--theia-focusBorder, #007acc); border: 1px solid rgba(0,122,204,0.3); }

/* ─── Footer / API Status ───────────────────────────────────────────────── */
.navri-footer {
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 5px 12px;
    font-size: 10px;
    color: var(--theia-descriptionForeground, #666);
    border-top: 1px solid var(--theia-panel-border, #2a2a2a);
    flex-shrink: 0;
}

.navri-api-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    flex-shrink: 0;
}

.navri-api-dot-online {
    background: #66bb6a;
    box-shadow: 0 0 4px rgba(102, 187, 106, 0.6);
}

.navri-api-dot-offline {
    background: #616161;
}
`, "",{"version":3,"sources":["webpack://./../../../extensions/navri-agentic-panel/src/browser/style/navri-panel.css"],"names":[],"mappings":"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","sourcesContent":["/* ─── Navri Panel Icon (sidebar tab) ────────────────────────────────────── */\n.navri-panel-icon::before {\n    content: '◈';\n    font-size: 16px;\n    font-style: normal;\n}\n\n/* ─── Root container ────────────────────────────────────────────────────── */\n.navri-panel {\n    display: flex;\n    flex-direction: column;\n    height: 100%;\n    overflow-y: auto;\n    overflow-x: hidden;\n    background: var(--theia-sideBar-background, #1e1e1e);\n    color: var(--theia-foreground, #cccccc);\n    font-size: 12px;\n    font-family: var(--theia-font-family, 'Segoe UI', sans-serif);\n}\n\n/* ─── Header / Logo ─────────────────────────────────────────────────────── */\n.navri-header {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    padding: 14px 12px 12px;\n    border-bottom: 1px solid var(--theia-panel-border, #333);\n    background: linear-gradient(135deg, #0f1923 0%, #1a2332 100%);\n    flex-shrink: 0;\n}\n\n.navri-logo-mark {\n    font-size: 28px;\n    color: #4fc3f7;\n    line-height: 1;\n    text-shadow: 0 0 12px rgba(79, 195, 247, 0.5);\n}\n\n.navri-logo-text {\n    display: flex;\n    flex-direction: column;\n}\n\n.navri-logo-name {\n    font-size: 15px;\n    font-weight: 700;\n    color: #e8f4fd;\n    letter-spacing: 0.5px;\n}\n\n.navri-logo-tagline {\n    font-size: 10px;\n    color: #78909c;\n    letter-spacing: 0.8px;\n    text-transform: uppercase;\n}\n\n/* ─── License Badge ─────────────────────────────────────────────────────── */\n.navri-license-badge {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    padding: 5px 12px;\n    font-size: 11px;\n    border-bottom: 1px solid var(--theia-panel-border, #333);\n    flex-shrink: 0;\n}\n\n.navri-license-valid {\n    background: rgba(76, 175, 80, 0.12);\n    color: #81c784;\n}\n\n.navri-license-invalid {\n    background: rgba(244, 67, 54, 0.12);\n    color: #e57373;\n}\n\n.navri-license-icon {\n    font-weight: 700;\n}\n\n.navri-license-type {\n    font-weight: 600;\n    letter-spacing: 0.5px;\n}\n\n.navri-license-expiry {\n    margin-left: auto;\n    opacity: 0.7;\n}\n\n/* ─── Status Message ────────────────────────────────────────────────────── */\n.navri-status {\n    padding: 5px 12px;\n    font-size: 11px;\n    border-bottom: 1px solid var(--theia-panel-border, #333);\n    flex-shrink: 0;\n}\n\n.navri-status-info {\n    background: rgba(33, 150, 243, 0.1);\n    color: #64b5f6;\n}\n\n.navri-status-success {\n    background: rgba(76, 175, 80, 0.1);\n    color: #81c784;\n}\n\n.navri-status-error {\n    background: rgba(244, 67, 54, 0.1);\n    color: #e57373;\n}\n\n/* ─── Loading ───────────────────────────────────────────────────────────── */\n.navri-loading {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    padding: 16px 12px;\n    color: var(--theia-descriptionForeground, #888);\n    font-size: 12px;\n}\n\n.navri-spinner {\n    display: inline-block;\n    width: 12px;\n    height: 12px;\n    border: 2px solid rgba(79, 195, 247, 0.2);\n    border-top-color: #4fc3f7;\n    border-radius: 50%;\n    animation: navri-spin 0.8s linear infinite;\n}\n\n@keyframes navri-spin {\n    to { transform: rotate(360deg); }\n}\n\n/* ─── Sections ──────────────────────────────────────────────────────────── */\n.navri-sections {\n    flex: 1;\n    overflow-y: auto;\n}\n\n.navri-section {\n    border-bottom: 1px solid var(--theia-panel-border, #2a2a2a);\n}\n\n.navri-section-header {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    width: 100%;\n    padding: 7px 12px;\n    background: transparent;\n    border: none;\n    color: var(--theia-sideBarSectionHeader-foreground, #bbb);\n    font-size: 11px;\n    font-weight: 600;\n    letter-spacing: 0.8px;\n    text-transform: uppercase;\n    cursor: pointer;\n    text-align: left;\n}\n\n.navri-section-header:hover {\n    background: var(--theia-list-hoverBackground, rgba(255,255,255,0.04));\n}\n\n.navri-section-chevron {\n    font-size: 9px;\n    opacity: 0.6;\n    width: 10px;\n    flex-shrink: 0;\n}\n\n.navri-section-title {\n    flex: 1;\n}\n\n.navri-section-count {\n    background: var(--theia-badge-background, #4d4d4d);\n    color: var(--theia-badge-foreground, #ccc);\n    border-radius: 10px;\n    padding: 1px 6px;\n    font-size: 10px;\n    font-weight: 600;\n}\n\n/* ─── List Items ────────────────────────────────────────────────────────── */\n.navri-list {\n    list-style: none;\n    margin: 0;\n    padding: 0 0 4px;\n}\n\n.navri-list-item {\n    display: flex;\n    align-items: center;\n    padding: 4px 12px 4px 24px;\n    gap: 6px;\n    cursor: default;\n}\n\n.navri-list-item:hover {\n    background: var(--theia-list-hoverBackground, rgba(255,255,255,0.04));\n}\n\n.navri-item-name {\n    flex: 1;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    color: var(--theia-foreground, #ccc);\n}\n\n.navri-item-badge {\n    font-size: 10px;\n    padding: 1px 6px;\n    border-radius: 3px;\n    flex-shrink: 0;\n    text-transform: lowercase;\n}\n\n.navri-badge-success {\n    background: rgba(76, 175, 80, 0.2);\n    color: #81c784;\n}\n\n.navri-badge-error {\n    background: rgba(244, 67, 54, 0.18);\n    color: #e57373;\n}\n\n.navri-badge-neutral {\n    background: rgba(255, 255, 255, 0.07);\n    color: #90a4ae;\n}\n\n/* ─── Action Buttons ────────────────────────────────────────────────────── */\n.navri-actions {\n    display: flex;\n    flex-direction: column;\n    gap: 6px;\n    padding: 12px;\n    border-top: 1px solid var(--theia-panel-border, #333);\n    flex-shrink: 0;\n}\n\n.navri-btn {\n    padding: 6px 10px;\n    border: 1px solid var(--theia-button-secondaryBorder, #555);\n    border-radius: 3px;\n    background: var(--theia-button-secondaryBackground, #3a3a3a);\n    color: var(--theia-button-secondaryForeground, #ccc);\n    font-size: 12px;\n    cursor: pointer;\n    text-align: center;\n    transition: background 0.15s, border-color 0.15s;\n}\n\n.navri-btn:hover {\n    background: var(--theia-button-secondaryHoverBackground, #484848);\n    border-color: #777;\n}\n\n.navri-btn-primary {\n    background: var(--theia-button-background, #0e639c);\n    border-color: var(--theia-button-background, #0e639c);\n    color: var(--theia-button-foreground, #fff);\n}\n\n.navri-btn-primary:hover {\n    background: var(--theia-button-hoverBackground, #1177bb);\n    border-color: var(--theia-button-hoverBackground, #1177bb);\n}\n\n.navri-btn-accent {\n    background: rgba(79, 195, 247, 0.15);\n    border-color: rgba(79, 195, 247, 0.4);\n    color: #4fc3f7;\n}\n\n.navri-btn-accent:hover {\n    background: rgba(79, 195, 247, 0.25);\n    border-color: #4fc3f7;\n}\n\n/* ─── MCP Detail Panel ──────────────────────────────────────────────────── */\n.navri-mcp-row { cursor: pointer; }\n.navri-mcp-row:hover { background: var(--theia-list-hoverBackground, rgba(255,255,255,0.04)); }\n.navri-mcp-row-selected { background: var(--theia-list-activeSelectionBackground, rgba(255,255,255,0.06)); }\n.navri-mcp-chevron { margin-left: auto; font-size: 9px; opacity: 0.5; padding-left: 6px; }\n.navri-mcp-detail {\n    background: var(--theia-editor-background, #1e1e1e);\n    border-left: 2px solid var(--theia-focusBorder, #007acc);\n    margin: 0 8px 4px 24px;\n    padding: 8px 10px;\n    border-radius: 0 4px 4px 0;\n}\n.navri-mcp-detail-row { display: flex; flex-direction: column; margin-bottom: 6px; }\n.navri-mcp-detail-row:last-child { margin-bottom: 0; }\n.navri-mcp-detail-label { font-size: 9px; text-transform: uppercase; letter-spacing: 0.5px; opacity: 0.5; margin-bottom: 2px; }\n.navri-mcp-detail-value { font-size: 11px; opacity: 0.9; word-break: break-all; }\n.navri-mcp-detail-code { font-family: monospace; font-size: 10px; background: rgba(255,255,255,0.05); padding: 2px 4px; border-radius: 3px; }\n.navri-mcp-caps-list { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 2px; }\n.navri-mcp-cap-tag { font-size: 10px; padding: 1px 6px; border-radius: 3px; background: rgba(0,122,204,0.2); color: var(--theia-focusBorder, #007acc); border: 1px solid rgba(0,122,204,0.3); }\n\n/* ─── Footer / API Status ───────────────────────────────────────────────── */\n.navri-footer {\n    display: flex;\n    align-items: center;\n    gap: 5px;\n    padding: 5px 12px;\n    font-size: 10px;\n    color: var(--theia-descriptionForeground, #666);\n    border-top: 1px solid var(--theia-panel-border, #2a2a2a);\n    flex-shrink: 0;\n}\n\n.navri-api-dot {\n    width: 6px;\n    height: 6px;\n    border-radius: 50%;\n    flex-shrink: 0;\n}\n\n.navri-api-dot-online {\n    background: #66bb6a;\n    box-shadow: 0 0 4px rgba(102, 187, 106, 0.6);\n}\n\n.navri-api-dot-offline {\n    background: #616161;\n}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "../../../extensions/navri-agentic-panel/lib/browser/navri-api-service.js"
/*!********************************************************************************!*\
  !*** ../../../extensions/navri-agentic-panel/lib/browser/navri-api-service.js ***!
  \********************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.NavriApiService = void 0;
const inversify_1 = __webpack_require__(/*! @theia/core/shared/inversify */ "../../node_modules/@theia/core/shared/inversify/index.js");
const API_BASE = 'http://servicosstdev.caixavidaeprevidencia.intranet';
const TIMEOUT_MS = 4000;
let NavriApiService = class NavriApiService {
    constructor() {
        this._apiOnline = false;
    }
    get apiOnline() {
        return this._apiOnline;
    }
    async checkHealth() {
        var _a;
        try {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
            // Usa /api/mcps/ativos como proxy de health — não há endpoint /health dedicado
            const response = await fetch(`${API_BASE}/api/mcps/ativos`, { signal: controller.signal });
            clearTimeout(timer);
            this._apiOnline = response.ok;
        }
        catch (e) {
            this._apiOnline = false;
            console.error('[NavriAPI] checkHealth falhou:', (_a = e === null || e === void 0 ? void 0 : e.message) !== null && _a !== void 0 ? _a : e);
        }
        return this._apiOnline;
    }
    async getLicenseStatus() {
        return this.mockLicense();
    }
    async validateLicense() {
        return this.mockLicense();
    }
    async sendHeartbeat() {
        return this.mockHeartbeat();
    }
    async getAgents() {
        var _a, _b;
        try {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
            const res = await fetch(`${API_BASE}/api/agentes/ativos`, { signal: controller.signal });
            clearTimeout(timer);
            if (!res.ok)
                return this.mockAgents();
            const data = await res.json();
            this._apiOnline = true;
            const agentes = (_b = (_a = data.entidade) !== null && _a !== void 0 ? _a : data.Entidade) !== null && _b !== void 0 ? _b : [];
            if (!Array.isArray(agentes) || agentes.length === 0)
                return this.mockAgents();
            return agentes.map(a => {
                var _a, _b, _c, _d, _e, _f, _g;
                return ({
                    id: String((_b = (_a = a.idAge) !== null && _a !== void 0 ? _a : a.IdAge) !== null && _b !== void 0 ? _b : ''),
                    name: (_d = (_c = a.nomAge) !== null && _c !== void 0 ? _c : a.NomAge) !== null && _d !== void 0 ? _d : '',
                    description: (_f = (_e = a.desAge) !== null && _e !== void 0 ? _e : a.DesAge) !== null && _f !== void 0 ? _f : '',
                    status: ((_g = a.staAge) !== null && _g !== void 0 ? _g : a.StaAge) === 'A' ? 'active' : 'idle',
                    skills: [],
                });
            });
        }
        catch (_c) {
            this._apiOnline = false;
            return this.mockAgents();
        }
    }
    async getSkills() {
        // Skills ainda não têm endpoint próprio no backend — retorna catálogo local
        return this.mockSkills();
    }
    async getMCPs() {
        var _a, _b;
        try {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
            const res = await fetch(`${API_BASE}/api/mcps/ativos`, { signal: controller.signal });
            clearTimeout(timer);
            if (!res.ok)
                return this.mockMCPs();
            const data = await res.json();
            this._apiOnline = true;
            const mcps = (_b = (_a = data.entidade) !== null && _a !== void 0 ? _a : data.Entidade) !== null && _b !== void 0 ? _b : [];
            if (!Array.isArray(mcps) || mcps.length === 0)
                return this.mockMCPs();
            return mcps.map(m => {
                var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q;
                const caps = (_b = (_a = m.txtCapabilitiesMcp) !== null && _a !== void 0 ? _a : m.TxtCapabilitiesMcp) !== null && _b !== void 0 ? _b : '';
                return {
                    id: String((_d = (_c = m.idMcp) !== null && _c !== void 0 ? _c : m.IdMcp) !== null && _d !== void 0 ? _d : ''),
                    name: (_f = (_e = m.nomMcp) !== null && _e !== void 0 ? _e : m.NomMcp) !== null && _f !== void 0 ? _f : '',
                    description: (_h = (_g = m.desMcp) !== null && _g !== void 0 ? _g : m.DesMcp) !== null && _h !== void 0 ? _h : '',
                    endpoint: (_k = (_j = m.txtArgsMcp) !== null && _j !== void 0 ? _j : m.TxtArgsMcp) !== null && _k !== void 0 ? _k : '',
                    command: (_m = (_l = m.txtCommandMcp) !== null && _l !== void 0 ? _l : m.TxtCommandMcp) !== null && _m !== void 0 ? _m : '',
                    status: ((_o = m.staMcp) !== null && _o !== void 0 ? _o : m.StaMcp) === 'A' ? 'connected' : 'disconnected',
                    protocol: 'MCP 1.0',
                    version: (_q = (_p = m.nomVersaoMcp) !== null && _p !== void 0 ? _p : m.NomVersaoMcp) !== null && _q !== void 0 ? _q : '',
                    capabilities: caps ? caps.split(',').map((s) => s.trim()).filter(Boolean) : [],
                };
            });
        }
        catch (_c) {
            this._apiOnline = false;
            return this.mockMCPs();
        }
    }
    async runDataDiscovery() {
        return this.mockDiscovery();
    }
    // ─── Fallback mock (API offline) ───────────────────────────────────────────
    mockLicense() {
        return {
            valid: true,
            type: 'development',
            message: 'Modo desenvolvimento – API offline',
            seats: 1
        };
    }
    mockHeartbeat() {
        return {
            accepted: false,
            nextHeartbeatIn: 0,
            message: 'API offline – heartbeat simulado localmente'
        };
    }
    mockAgents() {
        return [
            {
                id: 'agent-001',
                name: 'Data Discovery Agent',
                description: 'Cataloga e perfilha fontes de dados automaticamente',
                status: 'active',
                skills: ['schema-analyzer', 'data-profiler']
            },
            {
                id: 'agent-002',
                name: 'SQL Query Agent',
                description: 'Gera e otimiza queries SQL em linguagem natural',
                status: 'idle',
                skills: ['query-builder', 'query-optimizer']
            },
            {
                id: 'agent-003',
                name: 'Documentation Agent',
                description: 'Gera documentação técnica a partir de schemas e código',
                status: 'idle',
                skills: ['report-generator']
            },
            {
                id: 'agent-004',
                name: 'Sentinela Agent',
                description: 'Explora o DWH SQL Server, cria views de monitoramento e configura regras de alerta no Sentinela',
                status: 'active',
                skills: ['generate_sql_view', 'create_sentinel_alert', 'search_data_assets']
            }
        ];
    }
    mockSkills() {
        return [
            { id: 'sk-001', name: 'Query Builder', description: 'Constrói queries SQL otimizadas', type: 'query' },
            { id: 'sk-002', name: 'Schema Analyzer', description: 'Analisa estrutura de schemas de banco de dados', type: 'analysis' },
            { id: 'sk-003', name: 'Data Profiler', description: 'Gera perfil estatístico de datasets', type: 'analysis' },
            { id: 'sk-004', name: 'Report Generator', description: 'Gera relatórios em Markdown e PDF', type: 'report' },
            { id: 'sk-005', name: 'Data Discovery', description: 'Descobre e cataloga fontes de dados', type: 'discovery' }
        ];
    }
    mockMCPs() {
        return [];
    }
    mockDiscovery() {
        return {
            datasets: 0,
            tables: 0,
            columns: 0,
            message: 'API offline – execute o Navri Core API para discovery real'
        };
    }
};
NavriApiService = __decorate([
    (0, inversify_1.injectable)()
], NavriApiService);
exports.NavriApiService = NavriApiService;


/***/ },

/***/ "../../../extensions/navri-agentic-panel/lib/browser/navri-frontend-module.js"
/*!************************************************************************************!*\
  !*** ../../../extensions/navri-agentic-panel/lib/browser/navri-frontend-module.js ***!
  \************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
__webpack_require__(/*! ../../src/browser/style/navri-panel.css */ "../../../extensions/navri-agentic-panel/src/browser/style/navri-panel.css");
const inversify_1 = __webpack_require__(/*! @theia/core/shared/inversify */ "../../node_modules/@theia/core/shared/inversify/index.js");
const browser_1 = __webpack_require__(/*! @theia/core/lib/browser */ "../../node_modules/@theia/core/lib/browser/index.js");
const navri_panel_widget_1 = __webpack_require__(/*! ./navri-panel-widget */ "../../../extensions/navri-agentic-panel/lib/browser/navri-panel-widget.js");
const navri_panel_contribution_1 = __webpack_require__(/*! ./navri-panel-contribution */ "../../../extensions/navri-agentic-panel/lib/browser/navri-panel-contribution.js");
const navri_api_service_1 = __webpack_require__(/*! ./navri-api-service */ "../../../extensions/navri-agentic-panel/lib/browser/navri-api-service.js");
exports["default"] = new inversify_1.ContainerModule(bind => {
    bind(navri_api_service_1.NavriApiService).toSelf().inSingletonScope();
    (0, browser_1.bindViewContribution)(bind, navri_panel_contribution_1.NavriPanelContribution);
    bind(browser_1.FrontendApplicationContribution).toService(navri_panel_contribution_1.NavriPanelContribution);
    bind(navri_panel_widget_1.NavriPanelWidget).toSelf();
    bind(browser_1.WidgetFactory).toDynamicValue(context => ({
        id: navri_panel_widget_1.NavriPanelWidget.ID,
        createWidget: () => context.container.get(navri_panel_widget_1.NavriPanelWidget)
    })).inSingletonScope();
});


/***/ },

/***/ "../../../extensions/navri-agentic-panel/lib/browser/navri-panel-contribution.js"
/*!***************************************************************************************!*\
  !*** ../../../extensions/navri-agentic-panel/lib/browser/navri-panel-contribution.js ***!
  \***************************************************************************************/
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
exports.NavriPanelContribution = void 0;
const inversify_1 = __webpack_require__(/*! @theia/core/shared/inversify */ "../../node_modules/@theia/core/shared/inversify/index.js");
const browser_1 = __webpack_require__(/*! @theia/core/lib/browser */ "../../node_modules/@theia/core/lib/browser/index.js");
const navri_panel_widget_1 = __webpack_require__(/*! ./navri-panel-widget */ "../../../extensions/navri-agentic-panel/lib/browser/navri-panel-widget.js");
let NavriPanelContribution = class NavriPanelContribution extends browser_1.AbstractViewContribution {
    constructor() {
        super({
            widgetId: navri_panel_widget_1.NavriPanelWidget.ID,
            widgetName: navri_panel_widget_1.NavriPanelWidget.LABEL,
            defaultWidgetOptions: {
                area: 'left',
                rank: 500
            },
            toggleCommandId: 'navri.panel.toggle'
        });
    }
    async initializeLayout(_app) {
        await this.openView({ activate: false, reveal: false });
    }
};
NavriPanelContribution = __decorate([
    (0, inversify_1.injectable)(),
    __metadata("design:paramtypes", [])
], NavriPanelContribution);
exports.NavriPanelContribution = NavriPanelContribution;


/***/ },

/***/ "../../../extensions/navri-agentic-panel/lib/browser/navri-panel-widget.js"
/*!*********************************************************************************!*\
  !*** ../../../extensions/navri-agentic-panel/lib/browser/navri-panel-widget.js ***!
  \*********************************************************************************/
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
var NavriPanelWidget_1;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.NavriArtifactWidget = exports.NavriPanelWidget = void 0;
const React = __importStar(__webpack_require__(/*! react */ "../../node_modules/react/index.js"));
const inversify_1 = __webpack_require__(/*! @theia/core/shared/inversify */ "../../node_modules/@theia/core/shared/inversify/index.js");
const browser_1 = __webpack_require__(/*! @theia/core/lib/browser */ "../../node_modules/@theia/core/lib/browser/index.js");
const command_1 = __webpack_require__(/*! @theia/core/lib/common/command */ "../../node_modules/@theia/core/lib/common/command.js");
const navri_api_service_1 = __webpack_require__(/*! ./navri-api-service */ "../../../extensions/navri-agentic-panel/lib/browser/navri-api-service.js");
let NavriPanelWidget = NavriPanelWidget_1 = class NavriPanelWidget extends browser_1.ReactWidget {
    constructor() {
        super(...arguments);
        this.agents = [];
        this.skills = [];
        this.mcps = [];
        this.loading = true;
        this.statusMessage = '';
        this.statusKind = 'info';
    }
    navriInit() {
        this.id = NavriPanelWidget_1.ID;
        this.title.label = NavriPanelWidget_1.LABEL;
        this.title.caption = 'Navri Agentic Workspace';
        this.title.closable = true;
        this.title.iconClass = 'navri-panel-icon';
        this.addClass('navri-panel-container');
        this.update();
        this.loadData();
        window.addEventListener('navri-artifact', (e) => {
            this.openArtifact(e.detail);
        });
    }
    openArtifact(detail) {
        const id = NavriArtifactWidget.ID_PREFIX + (detail.id || Date.now());
        const existing = this.shell.getWidgetById(id);
        if (existing) {
            this.shell.activateWidget(id);
            return;
        }
        const w = new NavriArtifactWidget(id, detail.payload || detail);
        this.shell.addWidget(w, { area: 'main' });
        this.shell.activateWidget(id);
    }
    async loadData() {
        this.loading = true;
        this.update();
        const online = await this.api.checkHealth();
        const [agents, skills, mcps, license] = await Promise.all([
            this.api.getAgents(),
            this.api.getSkills(),
            this.api.getMCPs(),
            this.api.getLicenseStatus()
        ]);
        this.agents = agents;
        this.skills = skills;
        this.mcps = mcps;
        this.license = license;
        this.loading = false;
        if (!online) {
            this.statusMessage = 'API offline – exibindo dados mock locais';
            this.statusKind = 'info';
        }
        this.update();
    }
    async handleValidateLicense() {
        this.statusMessage = 'Validando licença...';
        this.statusKind = 'info';
        this.update();
        const result = await this.api.validateLicense();
        this.license = result;
        this.statusMessage = result.valid
            ? `Licença válida: ${result.message}`
            : `Licença inválida: ${result.message}`;
        this.statusKind = result.valid ? 'success' : 'error';
        this.update();
    }
    async handleSendHeartbeat() {
        this.statusMessage = 'Enviando heartbeat...';
        this.statusKind = 'info';
        this.update();
        const result = await this.api.sendHeartbeat();
        this.statusMessage = result.message;
        this.statusKind = result.accepted ? 'success' : 'info';
        this.update();
    }
    handleViewTraces() {
        let log = [];
        try {
            log = JSON.parse(localStorage.getItem('navri_trace_log') || '[]');
        }
        catch (e) { }
        if (log.length === 0) {
            alert('Nenhum trace registrado ainda. Faça perguntas aos agentes primeiro.');
            return;
        }
        const rows = [...log].reverse().map(e => {
            const tools = (e.tools || []).map((t) => `<tr><td>${t.tool}</td><td><pre>${(t.args || '').replace(/</g, '&lt;').substring(0, 200)}</pre></td><td><pre>${(t.result || '').replace(/</g, '&lt;').substring(0, 400)}</pre></td></tr>`).join('');
            const toolTable = tools ? `<table class="tool-table"><thead><tr><th>Tool</th><th>Args</th><th>Result</th></tr></thead><tbody>${tools}</tbody></table>` : '<em>nenhuma tool chamada</em>';
            return `<div class="entry">
                <div class="entry-header">
                    <span class="ts">${e.ts}</span>
                    <span class="agent">${e.agent}</span>
                    <span class="tokens">↑${e.tokens_in || 0} ↓${e.tokens_out || 0} tokens</span>
                </div>
                <div class="question">❓ ${(e.question || '').replace(/</g, '&lt;')}</div>
                <div class="tools-section"><strong>Tools chamadas:</strong>${toolTable}</div>
                <div class="response"><strong>Resposta:</strong><pre>${(e.response || '').replace(/</g, '&lt;')}</pre></div>
            </div>`;
        }).join('');
        const jsonl = log.map((e) => JSON.stringify(e)).join('\n');
        const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>CVP Agent Studio — Traces</title><style>
            body{font-family:'Segoe UI',sans-serif;background:#1e1e1e;color:#ccc;padding:16px;font-size:12px;}
            h1{color:#4fc3f7;font-size:16px;margin-bottom:12px;}
            .entry{border:1px solid #333;border-radius:6px;padding:12px;margin-bottom:12px;background:#252526;}
            .entry-header{display:flex;gap:12px;margin-bottom:8px;align-items:center;}
            .ts{color:#666;font-size:11px;}
            .agent{background:rgba(79,195,247,0.15);color:#4fc3f7;padding:2px 8px;border-radius:3px;font-size:11px;font-weight:600;}
            .tokens{color:#78909c;font-size:11px;margin-left:auto;}
            .question{color:#e8f4fd;margin-bottom:8px;padding:6px;background:#1a2332;border-radius:4px;}
            .tools-section{margin-bottom:8px;}
            .tool-table{width:100%;border-collapse:collapse;font-size:11px;margin-top:4px;}
            .tool-table th{background:#333;padding:4px 8px;text-align:left;}
            .tool-table td{border-top:1px solid #333;padding:4px 8px;vertical-align:top;}
            .tool-table pre{margin:0;white-space:pre-wrap;word-break:break-all;font-size:10px;max-height:80px;overflow:auto;}
            .response pre{white-space:pre-wrap;word-break:break-all;font-size:11px;background:#1a1a1a;padding:8px;border-radius:4px;max-height:150px;overflow:auto;}
            .export-btn{background:#0e639c;color:#fff;border:none;padding:8px 16px;border-radius:4px;cursor:pointer;margin-bottom:16px;font-size:12px;}
            .export-btn:hover{background:#1177bb;}
            .count{color:#78909c;font-size:11px;margin-left:12px;}
        </style></head><body>
        <h1>CVP Agent Studio — Trace de Agentes</h1>
        <button class="export-btn" onclick="navigator.clipboard.writeText(document.getElementById('jsonl').value);alert('Copiado!')">Copiar como JSONL</button>
        <span class="count">${log.length} interações registradas</span>
        <textarea id="jsonl" style="display:none">${jsonl.replace(/</g, '&lt;')}</textarea>
        ${rows}
        </body></html>`;
        const win = window.open('', '_blank', 'width=1100,height=750,scrollbars=yes');
        if (win) {
            win.document.write(html);
            win.document.close();
        }
    }
    async handleRunSync() {
        var _a, _b;
        this.statusMessage = 'Sincronizando com o backend...';
        this.statusKind = 'info';
        this.update();
        try {
            const online = await this.api.checkHealth();
            if (!online) {
                this.statusMessage = 'Backend inacessível — sincronização cancelada.';
                this.statusKind = 'error';
                this.update();
                return;
            }
            // Recarrega agentes e MCPs do backend
            const [agents, mcps] = await Promise.all([
                this.api.getAgents(),
                this.api.getMCPs(),
            ]);
            const antesAgentes = this.agents.length;
            const antesMcps = this.mcps.length;
            this.agents = agents;
            this.mcps = mcps;
            const novosAgentes = agents.length - antesAgentes;
            const novosMcps = mcps.length - antesMcps;
            const partes = [`${agents.length} agente(s), ${mcps.length} MCP(s) carregados.`];
            if (novosAgentes > 0)
                partes.push(`+${novosAgentes} agente(s) novo(s).`);
            if (novosMcps > 0)
                partes.push(`+${novosMcps} MCP(s) novo(s).`);
            this.statusMessage = partes.join(' ');
            this.statusKind = 'success';
            // Abre terminal com caminho absoluto derivado do preload (window.electronTheiaCore.navriRoot)
            try {
                const navriRoot = ((_a = window.electronTheiaCore) === null || _a === void 0 ? void 0 : _a.navriRoot) || '';
                const syncScript = navriRoot
                    ? navriRoot.replace(/\\/g, '/') + '/backend/navri-sync/sync.js'
                    : 'backend/navri-sync/sync.js';
                await this.commandService.executeCommand('terminal:new');
                setTimeout(() => {
                    this.commandService.executeCommand('workbench.action.terminal.sendSequence', {
                        text: `node "${syncScript}"\r`
                    }).catch(() => { });
                }, 800);
            }
            catch (e) {
                // Terminal não disponível — já temos a mensagem de status
            }
        }
        catch (e) {
            this.statusMessage = `Erro ao sincronizar: ${(_b = e === null || e === void 0 ? void 0 : e.message) !== null && _b !== void 0 ? _b : e}`;
            this.statusKind = 'error';
        }
        this.update();
    }
    render() {
        return (React.createElement("div", { className: 'navri-panel' },
            React.createElement(NavriHeader, null),
            this.renderLicenseBadge(),
            this.statusMessage && (React.createElement("div", { className: `navri-status navri-status-${this.statusKind}` }, this.statusMessage)),
            this.loading ? (React.createElement("div", { className: 'navri-loading' },
                React.createElement("span", { className: 'navri-spinner' }),
                "Carregando dados...")) : (React.createElement("div", { className: 'navri-sections' },
                React.createElement(NavriSection, { title: 'Agentes', count: this.agents.length, items: this.agents.map(a => ({
                        name: a.name,
                        badge: a.status,
                        badgeKind: a.status === 'active' ? 'success' : a.status === 'error' ? 'error' : 'neutral'
                    })) }),
                React.createElement(NavriSection, { title: 'Skills', count: this.skills.length, items: this.skills.map(s => ({
                        name: s.name,
                        badge: s.type,
                        badgeKind: 'neutral'
                    })) }),
                React.createElement(NavriMcpSection, { mcps: this.mcps, selectedMcp: this.selectedMcp, onSelect: mcp => {
                        var _a;
                        this.selectedMcp = ((_a = this.selectedMcp) === null || _a === void 0 ? void 0 : _a.id) === mcp.id ? undefined : mcp;
                        this.update();
                    } }))),
            React.createElement("div", { className: 'navri-actions' },
                React.createElement("button", { className: 'navri-btn navri-btn-primary', onClick: () => this.handleValidateLicense() }, "Validar Licen\u00E7a"),
                React.createElement("button", { className: 'navri-btn', onClick: () => this.handleSendHeartbeat() }, "Enviar Heartbeat"),
                React.createElement("button", { className: 'navri-btn navri-btn-accent', onClick: () => this.handleRunSync() }, "Realizar Sync"),
                React.createElement("button", { className: 'navri-btn', onClick: () => { try {
                        window.electronTheiaCore.requestReload();
                    }
                    catch (e) {
                        window.location.reload();
                    } } }, "Recarregar Workspace"),
                React.createElement("button", { className: 'navri-btn', onClick: () => this.handleViewTraces() }, "Ver Traces de Agentes")),
            React.createElement("div", { className: 'navri-footer' },
                React.createElement("span", { className: `navri-api-dot navri-api-dot-${this.api.apiOnline ? 'online' : 'offline'}` }),
                this.api.apiOnline ? 'API conectada' : 'API offline',
                " \u00B7 servicosstdev")));
    }
    renderLicenseBadge() {
        if (!this.license)
            return null;
        return (React.createElement("div", { className: `navri-license-badge navri-license-${this.license.valid ? 'valid' : 'invalid'}` },
            React.createElement("span", { className: 'navri-license-icon' }, this.license.valid ? '✓' : '✗'),
            React.createElement("span", { className: 'navri-license-type' }, this.license.type.toUpperCase()),
            this.license.expiresAt && (React.createElement("span", { className: 'navri-license-expiry' },
                "at\u00E9 ",
                this.license.expiresAt))));
    }
};
NavriPanelWidget.ID = 'navri-agentic-panel';
NavriPanelWidget.LABEL = 'Navri Agents';
__decorate([
    (0, inversify_1.inject)(navri_api_service_1.NavriApiService),
    __metadata("design:type", navri_api_service_1.NavriApiService)
], NavriPanelWidget.prototype, "api", void 0);
__decorate([
    (0, inversify_1.inject)(browser_1.ApplicationShell),
    __metadata("design:type", browser_1.ApplicationShell)
], NavriPanelWidget.prototype, "shell", void 0);
__decorate([
    (0, inversify_1.inject)(command_1.CommandService),
    __metadata("design:type", Object)
], NavriPanelWidget.prototype, "commandService", void 0);
__decorate([
    (0, inversify_1.postConstruct)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], NavriPanelWidget.prototype, "navriInit", null);
NavriPanelWidget = NavriPanelWidget_1 = __decorate([
    (0, inversify_1.injectable)()
], NavriPanelWidget);
exports.NavriPanelWidget = NavriPanelWidget;
// ─── NavriArtifactWidget ─────────────────────────────────────────────────────
class NavriArtifactWidget extends browser_1.BaseWidget {
    constructor(id, payload) {
        super();
        this._ro = null;
        this.id = id;
        this._payload = payload;
        const p = payload;
        this.title.label = (p && p.title) || 'Chart';
        this.title.iconClass = 'codicon codicon-graph-line';
        this.title.closable = true;
        this.title.caption = this.title.label;
        this.node.style.cssText = 'width:100%;height:100%;overflow:hidden;background:#1e1e1e;position:relative;';
        this._cv = document.createElement('canvas');
        this._cv.style.cssText = 'display:block;position:absolute;top:0;left:0;width:100%;height:100%;';
        this.node.appendChild(this._cv);
    }
    _draw() {
        const el = this.node;
        const cv = this._cv;
        const w = el.offsetWidth || 900;
        const h = el.offsetHeight || 500;
        if (w < 10 || h < 10)
            return;
        cv.width = w;
        cv.height = h;
        const drawFn = window._navriDrawChart;
        if (typeof drawFn === 'function' && this._payload) {
            try {
                drawFn(this._payload, cv);
            }
            catch (e) { /* ignore */ }
        }
    }
    onAfterAttach(msg) {
        super.onAfterAttach(msg);
        try {
            this._ro = new ResizeObserver(() => this._draw());
            this._ro.observe(this.node);
        }
        catch (e) { /* ignore */ }
        setTimeout(() => this._draw(), 100);
    }
    onAfterShow(msg) {
        super.onAfterShow(msg);
        setTimeout(() => this._draw(), 50);
    }
    onResize(msg) {
        super.onResize(msg);
        this._draw();
    }
    onBeforeDetach(msg) {
        if (this._ro) {
            this._ro.disconnect();
            this._ro = null;
        }
        super.onBeforeDetach(msg);
    }
}
exports.NavriArtifactWidget = NavriArtifactWidget;
NavriArtifactWidget.ID_PREFIX = 'navri-artifact-';
// ─── Presentational Components ─────────────────────────────────────────────
function NavriHeader() {
    return (React.createElement("div", { className: 'navri-header' },
        React.createElement("div", { className: 'navri-logo-mark' }, "\u25C8"),
        React.createElement("div", { className: 'navri-logo-text' },
            React.createElement("span", { className: 'navri-logo-name' }, "Navri"),
            React.createElement("span", { className: 'navri-logo-tagline' }, "Agentic Workspace"))));
}
function NavriSection({ title, count, items }) {
    const [collapsed, setCollapsed] = React.useState(false);
    return (React.createElement("div", { className: 'navri-section' },
        React.createElement("button", { className: 'navri-section-header', onClick: () => setCollapsed(!collapsed) },
            React.createElement("span", { className: 'navri-section-chevron' }, collapsed ? '▶' : '▼'),
            React.createElement("span", { className: 'navri-section-title' }, title),
            React.createElement("span", { className: 'navri-section-count' }, count)),
        !collapsed && (React.createElement("ul", { className: 'navri-list' }, items.map((item, i) => (React.createElement("li", { key: i, className: 'navri-list-item' },
            React.createElement("span", { className: 'navri-item-name' }, item.name),
            React.createElement("span", { className: `navri-item-badge navri-badge-${item.badgeKind}` }, item.badge))))))));
}
function NavriMcpSection({ mcps, selectedMcp, onSelect }) {
    const [collapsed, setCollapsed] = React.useState(false);
    return (React.createElement("div", { className: 'navri-section' },
        React.createElement("button", { className: 'navri-section-header', onClick: () => setCollapsed(!collapsed) },
            React.createElement("span", { className: 'navri-section-chevron' }, collapsed ? '▶' : '▼'),
            React.createElement("span", { className: 'navri-section-title' }, "MCPs"),
            React.createElement("span", { className: 'navri-section-count' }, mcps.length)),
        !collapsed && (React.createElement("ul", { className: 'navri-list' }, mcps.map(mcp => (React.createElement("li", { key: mcp.id },
            React.createElement("div", { className: `navri-list-item navri-mcp-row ${(selectedMcp === null || selectedMcp === void 0 ? void 0 : selectedMcp.id) === mcp.id ? 'navri-mcp-row-selected' : ''}`, onClick: () => onSelect(mcp), title: 'Clique para ver detalhes' },
                React.createElement("span", { className: 'navri-item-name' }, mcp.name),
                React.createElement("span", { className: `navri-item-badge navri-badge-${mcp.status === 'connected' ? 'success' : 'error'}` }, mcp.status),
                React.createElement("span", { className: 'navri-mcp-chevron' }, (selectedMcp === null || selectedMcp === void 0 ? void 0 : selectedMcp.id) === mcp.id ? '▲' : '▼')),
            (selectedMcp === null || selectedMcp === void 0 ? void 0 : selectedMcp.id) === mcp.id && (React.createElement(McpDetailPanel, { mcp: mcp })))))))));
}
function McpDetailPanel({ mcp }) {
    return (React.createElement("div", { className: 'navri-mcp-detail' },
        mcp.description && (React.createElement("div", { className: 'navri-mcp-detail-row' },
            React.createElement("span", { className: 'navri-mcp-detail-label' }, "Descri\u00E7\u00E3o"),
            React.createElement("span", { className: 'navri-mcp-detail-value' }, mcp.description))),
        mcp.version && (React.createElement("div", { className: 'navri-mcp-detail-row' },
            React.createElement("span", { className: 'navri-mcp-detail-label' }, "Vers\u00E3o"),
            React.createElement("span", { className: 'navri-mcp-detail-value' }, mcp.version))),
        mcp.command && (React.createElement("div", { className: 'navri-mcp-detail-row' },
            React.createElement("span", { className: 'navri-mcp-detail-label' }, "Comando"),
            React.createElement("span", { className: 'navri-mcp-detail-value navri-mcp-detail-code' }, mcp.command))),
        mcp.endpoint && (React.createElement("div", { className: 'navri-mcp-detail-row' },
            React.createElement("span", { className: 'navri-mcp-detail-label' }, "Args"),
            React.createElement("span", { className: 'navri-mcp-detail-value navri-mcp-detail-code' }, mcp.endpoint))),
        React.createElement("div", { className: 'navri-mcp-detail-row' },
            React.createElement("span", { className: 'navri-mcp-detail-label' }, "Protocolo"),
            React.createElement("span", { className: 'navri-mcp-detail-value' }, mcp.protocol)),
        mcp.capabilities && mcp.capabilities.length > 0 && (React.createElement("div", { className: 'navri-mcp-detail-row navri-mcp-detail-caps' },
            React.createElement("span", { className: 'navri-mcp-detail-label' }, "Capacidades"),
            React.createElement("div", { className: 'navri-mcp-caps-list' }, mcp.capabilities.map((cap, i) => (React.createElement("span", { key: i, className: 'navri-mcp-cap-tag' }, cap))))))));
}


/***/ },

/***/ "../../../extensions/navri-agentic-panel/src/browser/style/navri-panel.css"
/*!*********************************************************************************!*\
  !*** ../../../extensions/navri-agentic-panel/src/browser/style/navri-panel.css ***!
  \*********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _theia_app_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../../../theia-app/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _theia_app_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_theia_app_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _theia_app_node_modules_css_loader_dist_cjs_js_navri_panel_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../../../theia-app/node_modules/css-loader/dist/cjs.js!./navri-panel.css */ "../../node_modules/css-loader/dist/cjs.js!../../../extensions/navri-agentic-panel/src/browser/style/navri-panel.css");

            

var options = {};

options.insert = "head";
options.singleton = false;

var update = _theia_app_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_theia_app_node_modules_css_loader_dist_cjs_js_navri_panel_css__WEBPACK_IMPORTED_MODULE_1__["default"], options);



/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_theia_app_node_modules_css_loader_dist_cjs_js_navri_panel_css__WEBPACK_IMPORTED_MODULE_1__["default"].locals || {});

/***/ }

}]);
//# sourceMappingURL=extensions_navri-agentic-panel_lib_browser_navri-frontend-module_js.js.map