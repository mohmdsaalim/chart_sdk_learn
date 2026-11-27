// Builds dist/: the SDK (ESM + IIFE global `ChartSDK`), the terminal UI kit (ESM + IIFE global `ChartTerminal`),
// minified copies, and the SDK stylesheet. Regenerates src/ui-kit/ from chart (1).html first when the source is present.
import * as esbuild from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const watch = process.argv.includes('--watch');
execFileSync(process.execPath, ['tools/gen-icons.mjs'], { stdio: 'inherit' });
if(existsSync('../chart (1).html')) execFileSync(process.execPath, ['tools/extract-terminal.mjs'], { stdio: 'inherit' });

const base = {
  bundle: true,
  loader: { '.css': 'text', '.html': 'text' },   // CSS + markup are bundled as strings and injected at runtime
  target: ['es2020'],
  sourcemap: true,
  logLevel: 'info',
};
const sdk = { ...base, entryPoints: ['src/index.js'] }, kit = { ...base, entryPoints: ['src/ui-kit/index.js'] };
const builds = [
  { ...sdk, format: 'esm', outfile: 'dist/chart-sdk.esm.js' },
  { ...sdk, format: 'esm', outfile: 'dist/chart-sdk.esm.min.js', minify: true },
  { ...sdk, format: 'iife', globalName: 'ChartSDK', outfile: 'dist/chart-sdk.js' },
  { ...sdk, format: 'iife', globalName: 'ChartSDK', outfile: 'dist/chart-sdk.min.js', minify: true },
  { ...kit, format: 'esm', outfile: 'dist/chart-terminal.esm.js' },
  { ...kit, format: 'iife', globalName: 'ChartTerminal', outfile: 'dist/chart-terminal.js' },
  { ...kit, format: 'iife', globalName: 'ChartTerminal', outfile: 'dist/chart-terminal.min.js', minify: true },
];

mkdirSync('dist', { recursive: true });
writeFileSync('dist/chart-sdk.css', readFileSync('src/theme/tokens.css', 'utf8') + '\n' + readFileSync('src/theme/sdk.css', 'utf8'));

if(watch){
  for(const b of builds) await (await esbuild.context(b)).watch();
} else {
  await Promise.all(builds.map(b => esbuild.build(b)));
}
