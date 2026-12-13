# Sofa 3D configurator (Da Vinci, BonBon, Curved Sectional)

## Sending it to someone
Send **`Sofa Configurator 3D.html`** (one file, about 3.1 MB, with both 3D models inside it).
They double-click it and it opens in Chrome, Edge, Firefox or Safari. Nothing to install.
It needs an internet connection, because the 3D engine loads from a public CDN.

## Phones and tablets
Phones don't run an .html file sent as an attachment: they need a link. Put this folder on a website
(below), then send the link. On the phone, "Add to Home Screen" saves it as an app with its own icon.
In free move, on-screen arrows and Up/Down buttons replace the keyboard.

## Putting it on a website
Upload `index.html` and the `model/` folder (or just the single HTML file), then add to the product page:
```html
<iframe src="/3d/" style="width:100%;height:720px;border:0" allow="clipboard-write" loading="lazy"></iframe>
```
No server code or database is needed. On a website, "Copy share link" saves the design in the link.

## Files in this folder
- `index.html`: the configurator
- `model/davinci.glb`: Da Vinci, 8 modules, Draco-compressed (0.63 MB, from an 8.8 MB FBX)
- `model/bonbon.glb`: BonBon, 9 modules, simplified and compressed (1.67 MB, from a 13.5 MB GLB).
- `model/curved.glb`: Curved Sectional, one piece with its own painted texture (370 KB, from a 12.9 MB GLB). Scaled to 75 cm high (373 × 267 cm); to change, re-run `blender-scripts/export_curved.py` with another height. Its source used meshopt compression, which Blender cannot open, so it was first re-saved uncompressed through three.js.
  Each curved module carries its joint edges (measured in Blender), so pieces snap together along the curve.
  The upholstered pieces have a dark dust cover underneath (added in Blender; the source shells were open).
- `manifest.webmanifest`, `icon-192.png`, `icon-512.png`: let phones save the page as a home-screen app
- `build-dist.js`: `npm run build` makes `dist/` (the website, code minified and scrambled) and the single shareable file `../Sofa Configurator 3D.html`
- `npm run deploy`: builds and publishes `dist/` to Cloudflare Pages (run `npx wrangler login` once first). Run `npm install` once after cloning.
- Only the scrambled build is ever published. This repository is private: keep it that way. See `LICENSE` (all rights reserved).
- `serve.js`: local preview (`node serve.js`, then http://localhost:8080)

## Moving around
- Normal view: drag to orbit, right-drag to pan, scroll zooms towards the mouse.
- **Free move** button (or F): fly around the room. W A S D / arrows to move, Q / E down / up,
  Shift to go faster, drag empty space to look around, scroll to go forward. "Fit view" returns to normal.

## Changing things
- Colours come from the materials in the FBX/GLB. Change them in Blender and re-export.
  The walnut grain is drawn by the page, because the FBX's walnut image wasn't saved inside it.
- Upholstery textures: `FABRICS` near the top of the script (`repeat` = tiles per metre).
- Collections, module names and ready-made layouts: `PRODUCTS` near the top of the script.
  A layout is a chain of modules from left to right; curved pieces connect at their joints automatically.
- Upholstery colour swatches: `colours` in `PRODUCTS`. Each one uses the colour of a material in the model file.
