// Try different ways to access electron API
try {
    const e = require('electron');
    console.log('require("electron") type:', typeof e);
    if (typeof e === 'object' && e !== null) {
        console.log('has app:', 'app' in e);
        console.log('keys:', Object.keys(e).slice(0, 5));
    } else {
        console.log('value:', e);
    }
} catch(err) {
    console.log('require("electron") error:', err.message);
}

// Try process.versions to verify Electron context
console.log('process.versions.electron:', process.versions.electron);
console.log('process.versions.node:', process.versions.node);
console.log('process.type:', process.type);
