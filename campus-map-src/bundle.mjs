import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const source = path.dirname(fileURLToPath(import.meta.url));
const root = path.dirname(source);
const input = path.join(root, 'assets');
const dist = path.join(root, 'dist');
const outputAssets = path.join(dist, 'assets');
const [page, css, catalogFile, model, poster, bundle] = await Promise.all([
  fs.readFile(path.join(source, 'index.html'), 'utf8'),
  fs.readFile(path.join(source, 'campus.css'), 'utf8'),
  fs.readFile(path.join(input, 'catalog.json'), 'utf8'),
  fs.readFile(path.join(input, 'campus-model.glb.gz')),
  fs.readFile(path.join(input, 'campus-poster.jpg')),
  build({
    entryPoints: [path.join(source, 'campus.mjs')],
    bundle: true,
    format: 'iife',
    target: 'es2022',
    minify: true,
    charset: 'utf8',
    legalComments: 'inline',
    write: false,
  }),
]);
if (model[0] !== 0x1f || model[1] !== 0x8b) {
  throw new Error('assets/campus-model.glb.gz must contain a gzip-compressed glTF model');
}
const catalog = JSON.stringify(JSON.parse(catalogFile));
const js = bundle.outputFiles[0].text;
await fs.mkdir(outputAssets, { recursive: true });
await Promise.all([
  fs.writeFile(path.join(dist, '.nojekyll'), ''),
  fs.writeFile(path.join(dist, 'index.html'), page),
  fs.writeFile(path.join(outputAssets, 'campus.css'), css),
  fs.writeFile(path.join(outputAssets, 'campus.js'), js),
  fs.writeFile(path.join(outputAssets, 'catalog.json'), catalog),
  fs.writeFile(path.join(outputAssets, 'campus-model.glb.gz'), model),
  fs.writeFile(path.join(outputAssets, 'campus-poster.jpg'), poster),
]);
console.log('GitHub Pages build:', dist);

if (process.argv.includes('--offline')) {
  const html = page
    .replace('<link rel="stylesheet" href="./assets/campus.css">', () => '<style>'+css+'</style>')
    .replace('./assets/campus-poster.jpg', () => 'data:image/jpeg;base64,'+poster.toString('base64'))
    .replace('<script defer src="./assets/campus.js"></script>', '')
    .replace('</body>', () => '<script>globalThis.qishanCampus={catalog:'+
      catalog.replaceAll('<','\\u003c')+',asset:"'+model.toString('base64')+'"};</script>\n<script>'+
      js.replaceAll(/<\/script/gi,'<\\/script')+'</script>\n</body>');
  const offline = path.join(root, 'offline');
  await fs.mkdir(offline, { recursive: true });
  await fs.writeFile(path.join(offline, '旗山校区三维沙盘.html'), html);
  console.log('Offline build:', offline);
}
