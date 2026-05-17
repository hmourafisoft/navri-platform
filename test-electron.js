const { app } = require('electron');
console.log('app type:', typeof app);
if (app) {
  app.on('ready', () => { console.log('ELECTRON READY OK'); app.quit(); });
} else {
  console.log('app is undefined - NOT running in Electron!');
  process.exit(1);
}
