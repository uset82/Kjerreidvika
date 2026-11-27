import { copyFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const shared = path.resolve(here, '../../../apps/inge-viewer');
const require = createRequire(path.join(shared, 'package.json'));

let bundler;
try {
  bundler = require('esbuild');
} catch {
  throw new Error('Install the locked viewer tools with npm ci in apps/inge-viewer before rebuilding Kjerreidvika.');
}
const output = path.join(here, 'assets');
await mkdir(output, { recursive: true });
await bundler.build({
  entryPoints: [path.join(here, 'src/viewer.js')],
  outfile: path.join(output, 'viewer.js'),
  nodePaths: [path.join(shared, 'node_modules')],
  bundle: true,
  format: 'esm',
  target: 'es2022',
  legalComments: 'eof',
  minify: true,
});
const threePackage = path.dirname(path.dirname(require.resolve('three')));
await copyFile(path.join(threePackage, 'LICENSE'), path.join(output, 'THREE-LICENSE.txt'));

