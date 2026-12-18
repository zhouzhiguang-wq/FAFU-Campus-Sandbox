import {footprint,eastCatalog,eastReturns} from './survey-east-grid.mjs';
import { southPlan } from './survey-south-line.mjs';
import fs from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { zijinPlan } from './survey-zijin-plan.mjs';
import { mobileModel } from './mobile-model.mjs';

const source = path.dirname(fileURLToPath(import.meta.url));
const root = path.dirname(source);
const input = path.join(root, 'assets');
const dist = path.join(root, 'dist');
const outputAssets = path.join(dist, 'assets');
const [template, startup, css, catalogFile, model, poster, portrait, bundle] = await Promise.all([
  fs.readFile(path.join(source, 'index.html'), 'utf8'),
  fs.readFile(path.join(source, 'startup.js'), 'utf8'),
  fs.readFile(path.join(source, 'campus.css'), 'utf8'),
  fs.readFile(path.join(input, 'catalog.json'), 'utf8'),
  fs.readFile(path.join(input, 'campus-model.glb.gz')),
  fs.readFile(path.join(input, 'campus-poster.jpg')),
  fs.readFile(path.join(input, 'campus-portrait.jpg')),
  build({
    entryPoints: [path.join(source, 'campus.mjs')],
    bundle: true,
    loader: { '.jpg': 'dataurl' },
    format: 'iife',
    target: 'es2019',
    minify: true,
    charset: 'utf8',
    legalComments: 'inline',
    write: false,
  }),
]);
if (model[0] !== 0x1f || model[1] !== 0x8b) {
  throw new Error('assets/campus-model.glb.gz must contain a gzip-compressed glTF model');
}
const [layoutPage, layoutStyle, baseLayout, layoutScript] = await Promise.all(
  ['layout.html', 'layout.css', 'campus-layout.json', 'layout.mjs']
    .map(file => fs.readFile(path.join(source, file), 'utf8')),
);
const plan=southPlan(zijinPlan(JSON.parse(baseLayout)));
plan.buildings=plan.buildings.map(footprint);
Object.assign(plan.nodes,eastReturns);
const layoutData=JSON.stringify(plan);
function campusPlan(modelLink) {
  return layoutPage
    .replace('./index.html', () => modelLink)
    .replace('<!-- layout-style -->', () => '<style>' + layoutStyle + '</style>')
    .replace('<!-- layout-data -->', () => '<script type="application/json" id="layout-data">' +
      layoutData.replaceAll('<', '\\u003c') + '</script>')
    .replace('<!-- layout-script -->', () => '<script type="module">' +
      layoutScript.replaceAll(/<\/script/gi, '<\\/script') + '</script>');
}

const page = template.replace('<!-- startup -->', () => '<script>'+startup+'</script>');
const catalog = JSON.stringify(eastCatalog(JSON.parse(catalogFile)));
const tiles = new Map();
const overview = await mobileModel(model, JSON.parse(catalog),(name,data)=>tiles.set(name,data));
const js = bundle.outputFiles[0].text;
// Use the same asset revision throughout the online build, keeping offline URLs intact.
const hash = createHash('sha256');
for (const data of [page, css, catalog, model, poster, portrait, js, layoutPage, layoutStyle, layoutData, layoutScript]) {
  hash.update(data);
}
hash.update(overview);
const revision = hash.digest('hex').slice(0, 12);
const digest = data => createHash('sha256').update(data).digest('hex').slice(0,12);
const modelRev = digest(model), previewRev = digest(overview);
const versioned = text => text.replace(
  /\.\/(?:assets\/(?:campus\.css|campus\.js|campus-(?:poster|portrait)\.jpg|catalog\.json|campus-overview\.glb\.gz|campus-model\.glb\.gz)|plan\.html)/g,
  url => url + '?v=' + (url.includes('campus-overview') ? previewRev :
    url.includes('campus-model') ? modelRev : revision),
);
// Start the first model request alongside the viewer bundle, even on a
// high-latency connection. The single-file build never touches the network.
const onlinePage=page.replace('  <!-- model-preload -->',`  <link rel="preload" as="script" href="./assets/campus.js" fetchpriority="high">
  <link rel="preload" as="fetch" crossorigin href="./assets/catalog.json">
  <script>
    // Decide once, before starting the download. A narrow desktop window
    // still gets the whole campus, and rotating a phone never changes mode.
    const quality = new URLSearchParams(location.search).get('quality');
    const mobile = (navigator.userAgentData && navigator.userAgentData.mobile) ||
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ||
      (matchMedia('(pointer: coarse) and (hover: none)').matches && !matchMedia('(any-pointer: fine)').matches);
    const full = quality === 'full' || (quality !== 'auto' && !mobile);
    const preload = document.createElement('link');
    preload.id = 'model-preload';
    preload.dataset.quality = full ? 'full' : 'auto';
    preload.rel = 'preload';
    preload.as = 'fetch';
    preload.crossOrigin = 'anonymous';
    preload.href = full
      ? './assets/campus-model.glb.gz' : './assets/campus-overview.glb.gz';
    document.head.append(preload);
  </script>`);
const detailDirectory = path.join(outputAssets,'hd');
await fs.mkdir(detailDirectory, { recursive: true });
for (const [name,bytes] of tiles) await fs.writeFile(path.join(detailDirectory,name),bytes);
// Blender may renumber both environment meshes and embedded texture maps.
// Remove only generated files that are absent from the new tile manifest.
for (const name of await fs.readdir(detailDirectory)) {
  if (/^(?:env-\d+\.glb\.gz|map-\d+\.(?:png|jpg))$/.test(name) && !tiles.has(name)) {
    await fs.unlink(path.join(detailDirectory,name));
  }
}
await Promise.all([
  fs.writeFile(path.join(dist, '.nojekyll'), ''),
  fs.cp(path.join(root,'share'),path.join(dist,'share'),{recursive:true}),
  fs.writeFile(path.join(dist, 'index.html'), versioned(onlinePage)),
  fs.writeFile(path.join(dist, 'plan.html'), campusPlan('./index.html')),
  fs.writeFile(path.join(outputAssets, 'campus.css'), css),
  fs.writeFile(path.join(outputAssets, 'campus.js'), versioned(js).replaceAll('__GEOMETRY_VERSION__',modelRev)),
  fs.writeFile(path.join(outputAssets, 'campus-overview.glb.gz'), overview),
  fs.writeFile(path.join(outputAssets, 'catalog.json'), catalog),
  fs.writeFile(path.join(outputAssets, 'campus-model.glb.gz'), model),
  fs.writeFile(path.join(outputAssets, 'campus-poster.jpg'), poster),
  fs.writeFile(path.join(outputAssets, 'campus-portrait.jpg'), portrait),
]);
console.log('GitHub Pages build:', dist);

if (process.argv.includes('--offline')) {
  const html = page
    .replace('<link rel="stylesheet" href="./assets/campus.css">', () => '<style>'+css+'</style>')
    .replace('./assets/campus-poster.jpg', () => 'data:image/jpeg;base64,'+poster.toString('base64'))
    .replace('./assets/campus-portrait.jpg', () => 'data:image/jpeg;base64,'+portrait.toString('base64'))
    .replace('<script defer data-campus-viewer src="./assets/campus.js"></script>', '')
    .replace('</body>', () => '<script>globalThis.qishanCampus={catalog:'+
      catalog.replaceAll('<','\\u003c')+',asset:"'+model.toString('base64')+'"};</script>\n<script>'+
      js.replaceAll(/<\/script/gi,'<\\/script')+'</script>\n</body>');
  const offline = path.join(root, 'offline');
  await fs.mkdir(offline, { recursive: true });
  await Promise.all([
    fs.writeFile(path.join(offline, '旗山校区三维沙盘.html'), html),
    fs.writeFile(path.join(offline, 'plan.html'), campusPlan('./旗山校区三维沙盘.html')),
  ]);
  console.log('Offline build:', offline);
}
