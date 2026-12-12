// Builds one self-contained HTML file with the 3D model inside it.
// Anyone can double-click the result to open it (internet needed for the 3D engine).
// Usage: node build-single.js
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
// Inline every model the page refers to ('model/xxx.glb') as a data URL
let count = 0;
// (the home-screen app lines are dropped: those files only work on a website)
const out = html.replace(/<!-- web-app -->.*\n/, '').replace(/'model\/([\w-]+\.glb)'/g, (_, file) => {
  count++;
  const glb = fs.readFileSync(path.join(__dirname, 'model', file)).toString('base64');
  return `'data:model/gltf-binary;base64,${glb}'`;
});
if (!count) throw new Error('No model paths found in index.html');
console.log('Inlined', count, 'models');
const dest = path.join(__dirname, '..', 'Sofa Configurator 3D.html');
fs.writeFileSync(dest, out);
console.log('Wrote', dest, (fs.statSync(dest).size / 1048576).toFixed(2) + ' MB');
