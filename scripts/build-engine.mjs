import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const modules = [
  'logo', 'core', 'engine', 'seed', 'shell', 'pages_purchase', 'po_doc',
  'pages_sales', 'pages_prod_inv', 'pages_cash_maint', 'pages_admin', 'io', 'main',
];
const chunks = await Promise.all(modules.map(async name => {
  const source = await readFile(resolve(root, 'src', 'engine-parts', `${name}.js`), 'utf8');
  return `/* --- ${name}.js --- */\n${source.trimEnd()}`;
}));

await writeFile(resolve(root, 'public', 'erp-engine.js'), `${chunks.join('\n\n')}\n`, 'utf8');
