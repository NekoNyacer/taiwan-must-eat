/**
 * Cuts the full fonts in fonts/ down to the characters the site really uses.
 * Huninn (粉圓) goes from 4.7 MB to a few dozen KB. This runs before every dev
 * start and build, so a new dish in foods.ts gets its characters by itself.
 */
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import subsetFont from 'subset-font';

const root = new URL('../', import.meta.url);

async function sourceText() {
  const src = new URL('src/', root);
  const files = await readdir(src, { recursive: true });
  const text = files.filter((f) => /\.(ts|svelte|json)$/.test(f) && !f.endsWith('.test.ts'));
  return (await Promise.all(text.map((f) => readFile(new URL(f, src), 'utf8')))).join('');
}

const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('');
const used = [...new Set(ascii + (await sourceText()))].filter((c) => c >= ' ');
const isHan = (c) => /\p{Script=Han}/u.test(c);

const jobs = [
  { from: 'Huninn-Regular.ttf', to: 'huninn.woff2', chars: used.filter(isHan) },
  {
    from: 'Asap-Variable.ttf',
    to: 'asap.woff2',
    chars: used.filter((c) => !isHan(c)),
    variationAxes: { wght: { min: 400, max: 800 }, wdth: { min: 75, max: 100 } },
  },
];

await mkdir(new URL('src/assets/fonts/', root), { recursive: true });
for (const { from, to, chars, variationAxes } of jobs) {
  const font = await readFile(new URL(`fonts/${from}`, root));
  const out = await subsetFont(font, chars.join(''), { targetFormat: 'woff2', variationAxes });
  await writeFile(new URL(`src/assets/fonts/${to}`, root), out);
  console.log(`${to}: ${chars.length} characters, ${(out.length / 1024).toFixed(0)} KB`);
}
