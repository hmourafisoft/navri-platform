/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "../../node_modules/@theia/core/lib/node sync recursive"
/*!*****************************************************!*\
  !*** ../../node_modules/@theia/core/lib/node/ sync ***!
  \*****************************************************/
(module) {

function webpackEmptyContext(req) {
	var e = new Error("Cannot find module '" + req + "'");
	e.code = 'MODULE_NOT_FOUND';
	throw e;
}
webpackEmptyContext.keys = () => ([]);
webpackEmptyContext.resolve = webpackEmptyContext;
webpackEmptyContext.id = "../../node_modules/@theia/core/lib/node sync recursive";
module.exports = webpackEmptyContext;

/***/ },

/***/ "../../node_modules/@theia/core/node_modules/yargs-parser sync recursive"
/*!**********************************************************************!*\
  !*** ../../node_modules/@theia/core/node_modules/yargs-parser/ sync ***!
  \**********************************************************************/
(module) {

function webpackEmptyContext(req) {
	var e = new Error("Cannot find module '" + req + "'");
	e.code = 'MODULE_NOT_FOUND';
	throw e;
}
webpackEmptyContext.keys = () => ([]);
webpackEmptyContext.resolve = webpackEmptyContext;
webpackEmptyContext.id = "../../node_modules/@theia/core/node_modules/yargs-parser sync recursive";
module.exports = webpackEmptyContext;

/***/ },

/***/ "../../node_modules/@theia/core/node_modules/yargs/build/lib sync recursive"
/*!*************************************************************************!*\
  !*** ../../node_modules/@theia/core/node_modules/yargs/build/lib/ sync ***!
  \*************************************************************************/
(module) {

function webpackEmptyContext(req) {
	var e = new Error("Cannot find module '" + req + "'");
	e.code = 'MODULE_NOT_FOUND';
	throw e;
}
webpackEmptyContext.keys = () => ([]);
webpackEmptyContext.resolve = webpackEmptyContext;
webpackEmptyContext.id = "../../node_modules/@theia/core/node_modules/yargs/build/lib sync recursive";
module.exports = webpackEmptyContext;

/***/ },

/***/ "../../node_modules/require-main-filename sync recursive"
/*!******************************************************!*\
  !*** ../../node_modules/require-main-filename/ sync ***!
  \******************************************************/
(module) {

function webpackEmptyContext(req) {
	var e = new Error("Cannot find module '" + req + "'");
	e.code = 'MODULE_NOT_FOUND';
	throw e;
}
webpackEmptyContext.keys = () => ([]);
webpackEmptyContext.resolve = webpackEmptyContext;
webpackEmptyContext.id = "../../node_modules/require-main-filename sync recursive";
module.exports = webpackEmptyContext;

/***/ },

/***/ "../../theia-extensions/product/lib/electron-main/icon-contribution.js"
/*!*****************************************************************************!*\
  !*** ../../theia-extensions/product/lib/electron-main/icon-contribution.js ***!
  \*****************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

/********************************************************************************
 * Copyright (C) 2021 EclipseSource and others.
 *
 * This program and the accompanying materials are made available under the
 * terms of the MIT License, which is available in the project root.
 *
 * SPDX-License-Identifier: MIT
 ********************************************************************************/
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
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.IconContribution = void 0;
const os = __importStar(__webpack_require__(/*! os */ "os"));
const path = __importStar(__webpack_require__(/*! path */ "path"));
const inversify_1 = __webpack_require__(/*! @theia/core/shared/inversify */ "../../node_modules/@theia/core/shared/inversify/index.js");
const electron_1 = __webpack_require__(/*! @theia/core/electron-shared/electron */ "../../node_modules/@theia/core/electron-shared/electron/index.js");
let IconContribution = class IconContribution {
    onStart(application) {
        if (os.platform() === 'linux') {
            const windowOptions = application.config.electron.windowOptions;
            if (windowOptions && windowOptions.icon === undefined) {
                // The window image is undefined. If the executable has an image set, this is used as a fallback.
                // Since AppImage does not support this anymore via electron-builder, set an image for the linux platform.
                windowOptions.icon = path.join(__dirname, '../../resources/icons/WindowIcon/512-512.png');
                // also update any existing windows, e.g. the splashscreen
                for (const window of electron_1.BrowserWindow.getAllWindows()) {
                    window.setIcon(path.join(__dirname, '../../resources/icons/WindowIcon/512-512.png'));
                }
            }
        }
    }
};
exports.IconContribution = IconContribution;
exports.IconContribution = IconContribution = __decorate([
    (0, inversify_1.injectable)()
], IconContribution);


/***/ },

/***/ "../../theia-extensions/product/lib/electron-main/theia-ide-main-module.js"
/*!*********************************************************************************!*\
  !*** ../../theia-extensions/product/lib/electron-main/theia-ide-main-module.js ***!
  \*********************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

/********************************************************************************
 * Copyright (C) 2021 EclipseSource and others.
 *
 * This program and the accompanying materials are made available under the
 * terms of the MIT License, which is available in the project root.
 *
 * SPDX-License-Identifier: MIT
 ********************************************************************************/
Object.defineProperty(exports, "__esModule", ({ value: true }));
const inversify_1 = __webpack_require__(/*! @theia/core/shared/inversify */ "../../node_modules/@theia/core/shared/inversify/index.js");
const electron_main_application_1 = __webpack_require__(/*! @theia/core/lib/electron-main/electron-main-application */ "../../node_modules/@theia/core/lib/electron-main/electron-main-application.js");
const icon_contribution_1 = __webpack_require__(/*! ./icon-contribution */ "../../theia-extensions/product/lib/electron-main/icon-contribution.js");
exports["default"] = new inversify_1.ContainerModule(bind => {
    bind(icon_contribution_1.IconContribution).toSelf().inSingletonScope();
    bind(electron_main_application_1.ElectronMainApplicationContribution).toService(icon_contribution_1.IconContribution);
});


/***/ },

/***/ "../../theia-extensions/updater/lib/common/updater/theia-updater.js"
/*!**************************************************************************!*\
  !*** ../../theia-extensions/updater/lib/common/updater/theia-updater.js ***!
  \**************************************************************************/
(__unused_webpack_module, exports) {

"use strict";

/********************************************************************************
 * Copyright (C) 2020 TypeFox, EclipseSource and others.
 *
 * This program and the accompanying materials are made available under the
 * terms of the MIT License, which is available in the project root.
 *
 * SPDX-License-Identifier: MIT
 ********************************************************************************/
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TheiaUpdaterClient = exports.TheiaUpdater = exports.TheiaUpdaterPath = void 0;
exports.TheiaUpdaterPath = '/services/theia-updater';
exports.TheiaUpdater = Symbol('TheiaUpdater');
exports.TheiaUpdaterClient = Symbol('TheiaUpdaterClient');


/***/ },

/***/ "../../theia-extensions/updater/lib/electron-main/update/theia-updater-impl.js"
/*!*************************************************************************************!*\
  !*** ../../theia-extensions/updater/lib/electron-main/update/theia-updater-impl.js ***!
  \*************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

/********************************************************************************
 * Copyright (C) 2020 TypeFox, EclipseSource and others.
 *
 * This program and the accompanying materials are made available under the
 * terms of the MIT License, which is available in the project root.
 *
 * SPDX-License-Identifier: MIT
 ********************************************************************************/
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
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TheiaUpdaterImpl = void 0;
const fs = __importStar(__webpack_require__(/*! fs-extra */ "../../node_modules/fs-extra/lib/index.js"));
const http = __importStar(__webpack_require__(/*! http */ "http"));
const os = __importStar(__webpack_require__(/*! os */ "os"));
const path = __importStar(__webpack_require__(/*! path */ "path"));
const inversify_1 = __webpack_require__(/*! @theia/core/shared/inversify */ "../../node_modules/@theia/core/shared/inversify/index.js");
const core_1 = __webpack_require__(/*! @theia/core */ "../../node_modules/@theia/core/lib/common/index.js");
const builder_util_runtime_1 = __webpack_require__(/*! builder-util-runtime */ "../../node_modules/builder-util-runtime/out/index.js");
const STABLE_CHANNEL_WINDOWS = 'https://download.eclipse.org/theia/ide/version/windows';
const STABLE_CHANNEL_MACOS = 'https://download.eclipse.org/theia/ide/latest/macos';
const STABLE_CHANNEL_MACOS_ARM = 'https://download.eclipse.org/theia/ide/latest/macos-arm';
const STABLE_CHANNEL_LINUX = 'https://download.eclipse.org/theia/ide/latest/linux';
const PREVIEW_CHANNEL_WINDOWS = 'https://download.eclipse.org/theia/ide-preview/version/windows';
const PREVIEW_CHANNEL_MACOS = 'https://download.eclipse.org/theia/ide-preview/latest/macos';
const PREVIEW_CHANNEL_MACOS_ARM = 'https://download.eclipse.org/theia/ide-preview/latest/macos-arm';
const PREVIEW_CHANNEL_LINUX = 'https://download.eclipse.org/theia/ide-preview/latest/linux';
// Next updates are currently only available for Linux.
// The feed is served from GitHub Release assets (rolling "next" tag).
const NEXT_CHANNEL_LINUX = 'https://github.com/eclipse-theia/theia-ide/releases/download/next';
const { autoUpdater } = __webpack_require__(/*! electron-updater */ "../../node_modules/electron-updater/out/main.js");
autoUpdater.logger = __webpack_require__(/*! electron-log */ "../../node_modules/electron-log/src/index.js");
autoUpdater.logger.transports.file.level = 'info';
let TheiaUpdaterImpl = class TheiaUpdaterImpl {
    constructor() {
        this.clients = [];
        this.settings = {
            checkForUpdates: true,
            checkInterval: 60,
            channel: 'stable'
        };
        this.initialCheck = true;
        this.reportOnFirstRegistration = false;
        this.cancellationToken = new builder_util_runtime_1.CancellationToken();
        autoUpdater.autoDownload = false;
        autoUpdater.on('update-available', (info) => {
            if (this.initialCheck) {
                this.initialCheck = false;
                if (this.clients.length === 0) {
                    this.reportOnFirstRegistration = true;
                }
            }
            const updateInfo = { version: info.version };
            this.clients.forEach(c => c.updateAvailable(true, updateInfo));
        });
        autoUpdater.on('update-not-available', () => {
            if (this.initialCheck) {
                this.initialCheck = false;
                return;
            }
            this.clients.forEach(c => c.updateAvailable(false));
        });
        autoUpdater.on('update-downloaded', () => {
            this.clients.forEach(c => c.notifyReadyToInstall());
        });
        autoUpdater.on('error', (err) => {
            if (err instanceof Error && err.message.includes('cancelled')) {
                return;
            }
            const errorLogPath = autoUpdater.logger.transports.file.getFile().path;
            this.clients.forEach(c => c.reportError({ message: 'An error has occurred while attempting to update.', errorLogPath }));
        });
    }
    checkForUpdates() {
        const feedURL = this.getFeedURL(this.settings.channel);
        autoUpdater.setFeedURL(feedURL);
        autoUpdater.checkForUpdates();
    }
    setUpdaterSettings(settings) {
        const settingsChanged = this.settings.checkForUpdates !== settings.checkForUpdates ||
            this.settings.checkInterval !== settings.checkInterval ||
            this.settings.channel !== settings.channel;
        this.settings = settings;
        if (settingsChanged) {
            this.scheduleUpdateChecks();
        }
    }
    onRestartToUpdateRequested() {
        autoUpdater.quitAndInstall();
    }
    cancel() {
        autoUpdater.logger.info('Update cancelled by user');
        this.cancellationToken.cancel();
        this.clients.forEach(c => c.reportCancelled());
    }
    downloadUpdate() {
        autoUpdater.logger.info('Downloading update');
        this.cancellationToken = new builder_util_runtime_1.CancellationToken();
        autoUpdater.downloadUpdate(this.cancellationToken);
        // record download stat, ignore errors
        fs.mkdtemp(path.join(os.tmpdir(), 'updater-'))
            .then(tmpDir => {
            const file = fs.createWriteStream(path.join(tmpDir, 'update'));
            http.get('https://www.eclipse.org/downloads/download.php?file=/theia/update&r=1', response => {
                response.pipe(file);
                file.on('finish', () => {
                    file.close();
                });
            });
        });
    }
    onStart(application) {
    }
    onStop(application) {
        this.stopUpdateCheckTimer();
    }
    scheduleUpdateChecks() {
        this.stopUpdateCheckTimer();
        if (!this.settings.checkForUpdates) {
            return;
        }
        this.checkForUpdates();
        const intervalMs = Math.max(this.settings.checkInterval, 1) * 60 * 1000;
        this.updateCheckTimer = setInterval(() => {
            if (this.settings.checkForUpdates) {
                this.checkForUpdates();
            }
        }, intervalMs);
    }
    stopUpdateCheckTimer() {
        if (this.updateCheckTimer) {
            clearInterval(this.updateCheckTimer);
            this.updateCheckTimer = undefined;
        }
    }
    setClient(client) {
        if (client) {
            this.clients.push(client);
            if (this.reportOnFirstRegistration) {
                this.reportOnFirstRegistration = false;
                this.clients.forEach(c => c.updateAvailable(true));
            }
        }
    }
    getFeedURL(channel) {
        if (core_1.isWindows) {
            const curVersion = autoUpdater.currentVersion.toString();
            // Next not yet available on Windows, fall back to stable
            return (channel === 'preview') ? PREVIEW_CHANNEL_WINDOWS.replace('version', curVersion) : STABLE_CHANNEL_WINDOWS.replace('version', curVersion);
        }
        else if (core_1.isOSX) {
            // Next not yet available on macOS, fall back to stable
            if (process.arch === 'arm64') {
                return (channel === 'preview') ? PREVIEW_CHANNEL_MACOS_ARM : STABLE_CHANNEL_MACOS_ARM;
            }
            else {
                return (channel === 'preview') ? PREVIEW_CHANNEL_MACOS : STABLE_CHANNEL_MACOS;
            }
        }
        else {
            if (channel === 'next') {
                return NEXT_CHANNEL_LINUX;
            }
            return (channel === 'preview') ? PREVIEW_CHANNEL_LINUX : STABLE_CHANNEL_LINUX;
        }
    }
    disconnectClient(client) {
        const index = this.clients.indexOf(client);
        if (index !== -1) {
            this.clients.splice(index, 1);
        }
    }
    dispose() {
        this.stopUpdateCheckTimer();
        this.clients.forEach(this.disconnectClient.bind(this));
    }
};
TheiaUpdaterImpl = __decorate([
    (0, inversify_1.injectable)(),
    __metadata("design:paramtypes", [])
], TheiaUpdaterImpl);
exports.TheiaUpdaterImpl = TheiaUpdaterImpl;


/***/ },

/***/ "../../theia-extensions/updater/lib/electron-main/update/theia-updater-main-module.js"
/*!********************************************************************************************!*\
  !*** ../../theia-extensions/updater/lib/electron-main/update/theia-updater-main-module.js ***!
  \********************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

/********************************************************************************
 * Copyright (C) 2020 TypeFox, EclipseSource and others.
 *
 * This program and the accompanying materials are made available under the
 * terms of the MIT License, which is available in the project root.
 *
 * SPDX-License-Identifier: MIT
 ********************************************************************************/
Object.defineProperty(exports, "__esModule", ({ value: true }));
const theia_updater_1 = __webpack_require__(/*! ../../common/updater/theia-updater */ "../../theia-extensions/updater/lib/common/updater/theia-updater.js");
const inversify_1 = __webpack_require__(/*! @theia/core/shared/inversify */ "../../node_modules/@theia/core/shared/inversify/index.js");
const electron_connection_handler_1 = __webpack_require__(/*! @theia/core/lib/electron-main/messaging/electron-connection-handler */ "../../node_modules/@theia/core/lib/electron-main/messaging/electron-connection-handler.js");
const electron_main_application_1 = __webpack_require__(/*! @theia/core/lib/electron-main/electron-main-application */ "../../node_modules/@theia/core/lib/electron-main/electron-main-application.js");
const proxy_factory_1 = __webpack_require__(/*! @theia/core/lib/common/messaging/proxy-factory */ "../../node_modules/@theia/core/lib/common/messaging/proxy-factory.js");
const theia_updater_impl_1 = __webpack_require__(/*! ./theia-updater-impl */ "../../theia-extensions/updater/lib/electron-main/update/theia-updater-impl.js");
exports["default"] = new inversify_1.ContainerModule(bind => {
    bind(theia_updater_impl_1.TheiaUpdaterImpl).toSelf().inSingletonScope();
    bind(theia_updater_1.TheiaUpdater).toService(theia_updater_impl_1.TheiaUpdaterImpl);
    bind(electron_main_application_1.ElectronMainApplicationContribution).toService(theia_updater_1.TheiaUpdater);
    bind(electron_connection_handler_1.ElectronConnectionHandler).toDynamicValue(context => new proxy_factory_1.JsonRpcConnectionHandler(theia_updater_1.TheiaUpdaterPath, client => {
        const server = context.container.get(theia_updater_1.TheiaUpdater);
        server.setClient(client);
        client.onDidCloseConnection(() => server.disconnectClient(client));
        return server;
    })).inSingletonScope();
});


/***/ },

/***/ "./src-gen/backend/electron-main.js"
/*!******************************************!*\
  !*** ./src-gen/backend/electron-main.js ***!
  \******************************************/
(__unused_webpack_module, __unused_webpack_exports, __webpack_require__) {

// @ts-check

__webpack_require__(/*! @theia/core/shared/reflect-metadata */ "../../node_modules/@theia/core/shared/reflect-metadata/index.js");
const { performance } = __webpack_require__(/*! perf_hooks */ "perf_hooks");
const startupLog = (milestone) => console.debug(`Electron main: ${milestone} [${(performance.now() / 1000).toFixed(3)} s since electron main start]`);
startupLog('loading modules...');

// Workaround for https://github.com/electron/electron/issues/9225. Chrome has an issue where
// in certain locales (e.g. PL), image metrics are wrongly computed. We explicitly set the
// LC_NUMERIC to prevent this from happening (selects the numeric formatting category of the
// C locale, http://en.cppreference.com/w/cpp/locale/LC_categories).
if (process.env.LC_ALL) {
    process.env.LC_ALL = 'C';
}
process.env.LC_NUMERIC = 'C';

(async () => {
    // Useful for Electron/NW.js apps as GUI apps on macOS doesn't inherit the `$PATH` define
    // in your dotfiles (.bashrc/.bash_profile/.zshrc/etc).
    // https://github.com/electron/electron/issues/550#issuecomment-162037357
    // https://github.com/eclipse-theia/theia/pull/3534#issuecomment-439689082
    (await __webpack_require__(/*! @theia/core/electron-shared/fix-path */ "../../node_modules/@theia/core/electron-shared/fix-path/index.js")).default();

    const { resolve } = __webpack_require__(/*! path */ "path");
    const theiaAppProjectPath = resolve(__dirname, '..', '..');
    process.env.THEIA_APP_PROJECT_PATH = theiaAppProjectPath;
    const { default: electronMainApplicationModule } = __webpack_require__(/*! @theia/core/lib/electron-main/electron-main-application-module */ "../../node_modules/@theia/core/lib/electron-main/electron-main-application-module.js");
    const { ElectronMainApplication, ElectronMainApplicationGlobals } = __webpack_require__(/*! @theia/core/lib/electron-main/electron-main-application */ "../../node_modules/@theia/core/lib/electron-main/electron-main-application.js");
    const { Container } = __webpack_require__(/*! @theia/core/shared/inversify */ "../../node_modules/@theia/core/shared/inversify/index.js");
    const { app } = __webpack_require__(/*! electron */ "electron");

    const config = {
    "applicationName": "CVP Agent Studio",
    "defaultTheme": {
        "light": "light",
        "dark": "dark"
    },
    "defaultIconTheme": "theia-file-icons",
    "electron": {
        "windowOptions": {},
        "showWindowEarly": false,
        "splashScreenOptions": {
            "content": "resources/CVPAgentHubSplash.svg",
            "height": 276,
            "width": 446
        },
        "uriScheme": "theia"
    },
    "defaultLocale": "",
    "validatePreferencesSchema": true,
    "reloadOnReconnect": true,
    "uriScheme": "theia",
    "preferences": {
        "toolbar.showToolbar": true,
        "updates.checkForUpdates": false
    }
};
    const isSingleInstance = true;

    if (isSingleInstance && !app.requestSingleInstanceLock(process.argv)) {
        // There is another instance running, exit now. The other instance will request focus.
        app.quit();
        return;
    }

    const container = new Container();
    container.load(electronMainApplicationModule);
    container.bind(ElectronMainApplicationGlobals).toConstantValue({
        THEIA_APP_PROJECT_PATH: theiaAppProjectPath,
        THEIA_BACKEND_MAIN_PATH: resolve(__dirname, 'main.js'),
        THEIA_FRONTEND_HTML_PATH: resolve(__dirname, '..', '..', 'lib', 'frontend', 'index.html'),
        THEIA_SECONDARY_WINDOW_HTML_PATH: resolve(__dirname, '..', '..', 'lib', 'frontend', 'secondary-window.html')
    });
    startupLog('container created');

    function load(raw) {
        return Promise.resolve(raw.default).then(module =>
            container.load(module)
        );
    }

    async function start() {
        startupLog('resolving application');
        const application = container.get(ElectronMainApplication);
        startupLog('application resolved');
        await application.start(config);
    }

    try {
        await load(__webpack_require__(/*! @theia/filesystem/lib/electron-main/electron-main-module */ "../../node_modules/@theia/filesystem/lib/electron-main/electron-main-module.js"));
        await load(__webpack_require__(/*! theia-ide-product-ext/lib/electron-main/theia-ide-main-module */ "../../theia-extensions/product/lib/electron-main/theia-ide-main-module.js"));
        await load(__webpack_require__(/*! theia-ide-updater-ext/lib/electron-main/update/theia-updater-main-module */ "../../theia-extensions/updater/lib/electron-main/update/theia-updater-main-module.js"));
        startupLog('modules loaded');
        await start();
    } catch (reason) {
        if (typeof reason !== 'number') {
            console.error('Failed to start the electron application.');
            if (reason) {
                console.error(reason);
            }
        }
        app.quit();
    };
})();


/***/ },

/***/ "../../node_modules/vscode-languageserver-types/lib/umd sync recursive"
/*!********************************************************************!*\
  !*** ../../node_modules/vscode-languageserver-types/lib/umd/ sync ***!
  \********************************************************************/
(module) {

function webpackEmptyContext(req) {
	var e = new Error("Cannot find module '" + req + "'");
	e.code = 'MODULE_NOT_FOUND';
	throw e;
}
webpackEmptyContext.keys = () => ([]);
webpackEmptyContext.resolve = webpackEmptyContext;
webpackEmptyContext.id = "../../node_modules/vscode-languageserver-types/lib/umd sync recursive";
module.exports = webpackEmptyContext;

/***/ },

/***/ "assert"
/*!*************************!*\
  !*** external "assert" ***!
  \*************************/
(module) {

"use strict";
module.exports = require("assert");

/***/ },

/***/ "buffer"
/*!*************************!*\
  !*** external "buffer" ***!
  \*************************/
(module) {

"use strict";
module.exports = require("buffer");

/***/ },

/***/ "child_process"
/*!********************************!*\
  !*** external "child_process" ***!
  \********************************/
(module) {

"use strict";
module.exports = require("child_process");

/***/ },

/***/ "constants"
/*!****************************!*\
  !*** external "constants" ***!
  \****************************/
(module) {

"use strict";
module.exports = require("constants");

/***/ },

/***/ "crypto"
/*!*************************!*\
  !*** external "crypto" ***!
  \*************************/
(module) {

"use strict";
module.exports = require("crypto");

/***/ },

/***/ "events"
/*!*************************!*\
  !*** external "events" ***!
  \*************************/
(module) {

"use strict";
module.exports = require("events");

/***/ },

/***/ "fs"
/*!*********************!*\
  !*** external "fs" ***!
  \*********************/
(module) {

"use strict";
module.exports = require("fs");

/***/ },

/***/ "http"
/*!***********************!*\
  !*** external "http" ***!
  \***********************/
(module) {

"use strict";
module.exports = require("http");

/***/ },

/***/ "https"
/*!************************!*\
  !*** external "https" ***!
  \************************/
(module) {

"use strict";
module.exports = require("https");

/***/ },

/***/ "module"
/*!*************************!*\
  !*** external "module" ***!
  \*************************/
(module) {

"use strict";
module.exports = require("module");

/***/ },

/***/ "net"
/*!**********************!*\
  !*** external "net" ***!
  \**********************/
(module) {

"use strict";
module.exports = require("net");

/***/ },

/***/ "node:os"
/*!**************************!*\
  !*** external "node:os" ***!
  \**************************/
(module) {

"use strict";
module.exports = require("node:os");

/***/ },

/***/ "node:process"
/*!*******************************!*\
  !*** external "node:process" ***!
  \*******************************/
(module) {

"use strict";
module.exports = require("node:process");

/***/ },

/***/ "os"
/*!*********************!*\
  !*** external "os" ***!
  \*********************/
(module) {

"use strict";
module.exports = require("os");

/***/ },

/***/ "path"
/*!***********************!*\
  !*** external "path" ***!
  \***********************/
(module) {

"use strict";
module.exports = require("path");

/***/ },

/***/ "perf_hooks"
/*!*****************************!*\
  !*** external "perf_hooks" ***!
  \*****************************/
(module) {

"use strict";
module.exports = require("perf_hooks");

/***/ },

/***/ "querystring"
/*!******************************!*\
  !*** external "querystring" ***!
  \******************************/
(module) {

"use strict";
module.exports = require("querystring");

/***/ },

/***/ "stream"
/*!*************************!*\
  !*** external "stream" ***!
  \*************************/
(module) {

"use strict";
module.exports = require("stream");

/***/ },

/***/ "string_decoder"
/*!*********************************!*\
  !*** external "string_decoder" ***!
  \*********************************/
(module) {

"use strict";
module.exports = require("string_decoder");

/***/ },

/***/ "tty"
/*!**********************!*\
  !*** external "tty" ***!
  \**********************/
(module) {

"use strict";
module.exports = require("tty");

/***/ },

/***/ "url"
/*!**********************!*\
  !*** external "url" ***!
  \**********************/
(module) {

"use strict";
module.exports = require("url");

/***/ },

/***/ "util"
/*!***********************!*\
  !*** external "util" ***!
  \***********************/
(module) {

"use strict";
module.exports = require("util");

/***/ },

/***/ "util/types"
/*!*****************************!*\
  !*** external "util/types" ***!
  \*****************************/
(module) {

"use strict";
module.exports = require("util/types");

/***/ },

/***/ "zlib"
/*!***********************!*\
  !*** external "zlib" ***!
  \***********************/
(module) {

"use strict";
module.exports = require("zlib");

/***/ },

/***/ "electron"
/*!****************************************!*\
  !*** external "require(\"electron\")" ***!
  \****************************************/
(module) {

"use strict";
module.exports = require("electron");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			loaded: false,
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Flag the module as loaded
/******/ 		module.loaded = true;
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = __webpack_module_cache__;
/******/ 	
/******/ 	// the startup function
/******/ 	__webpack_require__.x = () => {
/******/ 		// Load entry module and return exports
/******/ 		var __webpack_exports__ = __webpack_require__.O(undefined, ["vendors-node_modules_theia_core_lib_common_index_js-node_modules_theia_core_lib_common_menu_i-62760b","vendors-node_modules_theia_core_lib_common_file-uri_js-node_modules_theia_core_node_modules_y-a8e983","vendors-node_modules_theia_application-package_lib_application-props_js-node_modules_theia_co-c35f60","vendors-node_modules_theia_core_lib_electron-common_electron-token_js-node_modules_theia_elec-e75456","vendors-node_modules_theia_core_electron-shared_fix-path_index_js-node_modules_theia_core_lib-9055ff"], () => (__webpack_require__(__webpack_require__.s = "./src-gen/backend/electron-main.js")))
/******/ 		__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 		return __webpack_exports__;
/******/ 	};
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		var deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn, priority) => {
/******/ 			if(chunkIds) {
/******/ 				priority = priority || 0;
/******/ 				for(var i = deferred.length; i > 0 && deferred[i - 1][2] > priority; i--) deferred[i] = deferred[i - 1];
/******/ 				deferred[i] = [chunkIds, fn, priority];
/******/ 				return;
/******/ 			}
/******/ 			var notFulfilled = Infinity;
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				var [chunkIds, fn, priority] = deferred[i];
/******/ 				var fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if ((priority & 1 === 0 || notFulfilled >= priority) && Object.keys(__webpack_require__.O).every((key) => (__webpack_require__.O[key](chunkIds[j])))) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 						if(priority < notFulfilled) notFulfilled = priority;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					var r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/ensure chunk */
/******/ 	(() => {
/******/ 		__webpack_require__.f = {};
/******/ 		// This file contains only the entry chunk.
/******/ 		// The chunk loading function for additional chunks
/******/ 		__webpack_require__.e = (chunkId) => {
/******/ 			return Promise.all(Object.keys(__webpack_require__.f).reduce((promises, key) => {
/******/ 				__webpack_require__.f[key](chunkId, promises);
/******/ 				return promises;
/******/ 			}, []));
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/get javascript chunk filename */
/******/ 	(() => {
/******/ 		// This function allow to reference async chunks and chunks that the entrypoint depends on
/******/ 		__webpack_require__.u = (chunkId) => {
/******/ 			// return url for filenames based on template
/******/ 			return "" + chunkId + ".js";
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/node module decorator */
/******/ 	(() => {
/******/ 		__webpack_require__.nmd = (module) => {
/******/ 			module.paths = [];
/******/ 			if (!module.children) module.children = [];
/******/ 			return module;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		__webpack_require__.p = "";
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/require chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded chunks
/******/ 		// "1" means "loaded", otherwise not loaded yet
/******/ 		var installedChunks = {
/******/ 			"electron-main": 1
/******/ 		};
/******/ 		
/******/ 		__webpack_require__.O.require = (chunkId) => (installedChunks[chunkId]);
/******/ 		
/******/ 		var installChunk = (chunk) => {
/******/ 			var moreModules = chunk.modules, chunkIds = chunk.ids, runtime = chunk.runtime;
/******/ 			for(var moduleId in moreModules) {
/******/ 				if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 					__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 				}
/******/ 			}
/******/ 			if(runtime) runtime(__webpack_require__);
/******/ 			for(var i = 0; i < chunkIds.length; i++)
/******/ 				installedChunks[chunkIds[i]] = 1;
/******/ 			__webpack_require__.O();
/******/ 		};
/******/ 		
/******/ 		// require() chunk loading for javascript
/******/ 		__webpack_require__.f.require = (chunkId, promises) => {
/******/ 			// "1" is the signal for "already loaded"
/******/ 			if(!installedChunks[chunkId]) {
/******/ 				if(true) { // all chunks have JS
/******/ 					var installedChunk = require("./" + __webpack_require__.u(chunkId));
/******/ 					if (!installedChunks[chunkId]) {
/******/ 						installChunk(installedChunk);
/******/ 					}
/******/ 				} else installedChunks[chunkId] = 1;
/******/ 			}
/******/ 		};
/******/ 		
/******/ 		// no external install chunk
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/startup chunk dependencies */
/******/ 	(() => {
/******/ 		var next = __webpack_require__.x;
/******/ 		__webpack_require__.x = () => {
/******/ 			__webpack_require__.e("vendors-node_modules_theia_core_lib_common_index_js-node_modules_theia_core_lib_common_menu_i-62760b");
/******/ 			__webpack_require__.e("vendors-node_modules_theia_core_lib_common_file-uri_js-node_modules_theia_core_node_modules_y-a8e983");
/******/ 			__webpack_require__.e("vendors-node_modules_theia_application-package_lib_application-props_js-node_modules_theia_co-c35f60");
/******/ 			__webpack_require__.e("vendors-node_modules_theia_core_lib_electron-common_electron-token_js-node_modules_theia_elec-e75456");
/******/ 			__webpack_require__.e("vendors-node_modules_theia_core_electron-shared_fix-path_index_js-node_modules_theia_core_lib-9055ff");
/******/ 			return next();
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// module cache are used so entry inlining is disabled
/******/ 	// run startup
/******/ 	var __webpack_exports__ = __webpack_require__.x();
/******/ 	
/******/ })()
;
//# sourceMappingURL=electron-main.js.map