/**
 * Downloads the Wikimedia Commons photos listed in scripts/photos.json, crops
 * them to the card's shape, and records who took them.
 *
 *   npm run photos                 only dishes that have no photo yet
 *   npm run photos -- bubble-tea   these dishes again, after changing the list
 */
import { access, readFile, writeFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import sharp from 'sharp';

const run = promisify(execFile);
const root = new URL('../', import.meta.url);
const creditsFile = new URL('src/data/photo-credits.json', root);
const list = JSON.parse(await readFile(new URL('scripts/photos.json', root), 'utf8'));
const credits = JSON.parse(await readFile(creditsFile, 'utf8'));
const asked = process.argv.slice(2);

const photoFile = (id) => new URL(`src/assets/foods/${id}.webp`, root);
const exists = (url) => access(url).then(() => true, () => false);
const plain = (html = '') =>
  html.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&#0?39;/g, "'").replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, ' ').replaceAll('\u200b', '').replace(/\s+/g, ' ').trim();

// Wikimedia refuses download scripts that do not say how to reach their owner.
const userAgent = 'photo-fetch-script/1.0 (https://github.com/NekoNyacer/taiwan-must-eat)';

/** curl, because it follows the machine's proxy settings and Node's fetch does not. */
async function get(url) {
  const { stdout } = await run(
    'curl',
    ['-sSfL', '--retry', '4', '-A', userAgent, url],
    { encoding: 'buffer', maxBuffer: 64 * 1024 * 1024 },
  );
  return stdout;
}

for (const [id, { file, crop }] of Object.entries(list)) {
  if (asked.length ? !asked.includes(id) : await exists(photoFile(id))) continue;

  const query = new URLSearchParams({
    action: 'query', format: 'json', titles: `File:${file}`, prop: 'imageinfo',
    iiprop: 'url|extmetadata', iiurlwidth: '1280',
  });
  const reply = JSON.parse(await get(`https://commons.wikimedia.org/w/api.php?${query}`));
  const info = Object.values(reply.query.pages)[0].imageinfo?.[0];
  if (!info) {
    console.error(`${id}: “${file}” is not on Wikimedia Commons`);
    process.exitCode = 1;
    continue;
  }

  let image = sharp(await get(info.thumburl)).rotate();
  if (crop) {
    // Fractions of the picture: [left, top, width, height].
    const { width, height } = await sharp(await image.toBuffer()).metadata();
    const [left, top, w, h] = crop;
    image = sharp(await image.toBuffer()).extract({
      left: Math.round(left * width), top: Math.round(top * height),
      width: Math.round(w * width), height: Math.round(h * height),
    });
  }
  await image
    .resize(900, 720, { fit: 'cover', position: crop ? 'centre' : 'attention' })
    .webp({ quality: 74 })
    .toFile(photoFile(id).pathname);

  const meta = info.extmetadata;
  // The GFDL asks for its full text to travel with the photo, so the site carries a copy.
  const licenseUrl = meta.LicenseShortName?.value.startsWith('GFDL')
    ? 'licenses/gfdl-1.3.txt'
    : meta.LicenseUrl?.value;
  credits[id] = {
    title: file.replace(/\.\w+$/, '').replaceAll('_', ' '),
    author: plain(meta.Artist?.value) || 'Unknown author',
    license: meta.LicenseShortName?.value ?? 'See source',
    ...(licenseUrl && { licenseUrl }),
    source: info.descriptionurl,
  };
  console.log(`${id}: ${credits[id].author}, ${credits[id].license}`);
}

const sorted = Object.fromEntries(Object.entries(credits).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(creditsFile, `${JSON.stringify(sorted, null, 2)}\n`);
