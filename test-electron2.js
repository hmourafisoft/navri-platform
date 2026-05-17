const e = require('electron');
console.log('type:', typeof e);
console.log('keys:', Object.keys(e || {}).slice(0, 10).join(', '));
console.log('process.versions.electron:', process.versions.electron);
console.log('process.type:', process.type);
if (e && e.app) {
  e.app.on('ready', () => { console.log('READY'); e.app.quit(); });
}
