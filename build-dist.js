// Builds what visitors get, with the code minified and scrambled:
//   dist/                              the website (what Cloudflare Pages serves)
//   ../Sofa Configurator 3D.html       one file with the models inside, to send by hand
// Usage: npm run build   (or: npm run deploy, to also publish the site)
const fs = require('fs'), path = require('path'), esbuild = require('esbuild');
const dist = path.join(__dirname, 'dist');
const BANNER = '/* Copyright (c) 2026 Mmantawi. All rights reserved. Copying, reuse or redistribution is not permitted. */';

let html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const take = re => { const m = html.match(re); if (!m) throw new Error('Not found: ' + re); html = html.replace(m[0], '@@' + re.source.length + '@@'); return [m[1], '@@' + re.source.length + '@@']; };
const [code, codeAt] = take(/<script type="module">([\s\S]*?)<\/script>/);
const [css, cssAt] = take(/<style>([\s\S]*?)<\/style>/);
html = html.replace(/<!--[\s\S]*?-->/g, '').replace(/>\s+</g, '><').replace(/\n\s*/g, '\n')
  .replace(cssAt, `<style>${esbuild.transformSync(css, { loader: 'css', minify: true }).code.trim()}</style>`)
  .replace(codeAt, () => `<script type="module">${BANNER}\n${esbuild.transformSync(code,
    { loader: 'js', format: 'esm', minify: true, target: 'es2022', legalComments: 'none' }).code.trim()}</script>`);

// website
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, 'model'), { recursive: true });
fs.writeFileSync(path.join(dist, 'index.html'), html);
for (const f of ['manifest.webmanifest', 'icon-192.png', 'icon-512.png'])
  fs.copyFileSync(path.join(__dirname, f), path.join(dist, f));
for (const f of fs.readdirSync(path.join(__dirname, 'model')))
  fs.copyFileSync(path.join(__dirname, 'model', f), path.join(dist, 'model', f));
console.log('Wrote dist/', (fs.statSync(path.join(dist, 'index.html')).size / 1024).toFixed(0) + ' KB page');

// single file: models inlined as data URLs; home-screen app tags dropped (they only work on a website)
let count = 0;
const single = html
  .replace(/<link rel="(manifest|apple-touch-icon)"[^>]*>|<meta name="(apple-mobile-web-app-capable|theme-color)"[^>]*>/g, '')
  .replace(/(["'])model\/([\w-]+\.glb)\1/g, (_, q, file) => {
    count++;
    return `${q}data:model/gltf-binary;base64,${fs.readFileSync(path.join(__dirname, 'model', file)).toString('base64')}${q}`;
  });
if (!count) throw new Error('No model paths found');
const dest = path.join(__dirname, '..', 'Sofa Configurator 3D.html');
fs.writeFileSync(dest, single);
console.log('Inlined', count, 'models into', dest, (fs.statSync(dest).size / 1048576).toFixed(2) + ' MB');
