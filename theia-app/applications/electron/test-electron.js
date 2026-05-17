const e = require('electron');
console.log('typeof electron:', typeof e);
console.log('electron keys:', e ? Object.keys(e).slice(0, 10) : 'N/A');
if (e && e.app) {
    console.log('app available!', typeof e.app);
    e.app.on('ready', () => {
        console.log('App ready!');
        e.app.quit();
    });
} else {
    console.log('app NOT available. electron =', typeof e === 'string' ? e : JSON.stringify(e));
    process.exit(1);
}
