// Polyfill for Node 18: expose File and Blob as globals (required by undici >=5.x)
if (typeof File === 'undefined') {
  try { global.File = require('buffer').File; } catch(e) {}
}
if (typeof Blob === 'undefined') {
  try { global.Blob = require('buffer').Blob; } catch(e) {}
}
