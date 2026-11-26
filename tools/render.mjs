// Render frontpage.html to entry.png with headless Chromium (Playwright).
//
// The page is designed at 768 x 1024 CSS pixels — exactly the size the
// bounty gate accepts (at most 1024 x 1024 px, at most 1 MiB) — so the
// screenshot is taken at deviceScaleFactor 1 and needs no resampling.
//
// Playwright is not a dependency of this repository; it is resolved from
// the local tools install when present. Run:
//   node tools/render.mjs

import { createRequire } from 'node:module';
import { existsSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function loadChromium() {
  const candidates = [
    'playwright',
    '/home/hatch/workspace/tools/shots/node_modules/playwright/index.mjs',
    '/home/hatch/workspace/tools/shots/node_modules/playwright/lib/server/registry/index.js',
  ];
  const require = createRequire(import.meta.url);
  for (const candidate of candidates) {
    try {
      const mod = require(candidate);
      if (mod && mod.chromium) return mod.chromium;
    } catch { /* try the next candidate */ }
  }
  throw new Error('render: could not load Playwright from any known location');
}

const chromium = loadChromium();
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 768, height: 1024 }, deviceScaleFactor: 1 });
  await page.goto(new URL('../frontpage.html', import.meta.url).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const out = join(root, 'entry.png');
  await page.screenshot({ path: out, type: 'png' });
  const bytes = statSync(out).size;
  console.log(`render: wrote ${out} (${bytes} bytes, 768x1024)`);
  if (bytes > 1048576) throw new Error(`render: entry.png is ${bytes} bytes, over the 1 MiB gate`);
} finally {
  await browser.close();
}
if (!existsSync(join(root, 'entry.png'))) throw new Error('render: entry.png was not written');
