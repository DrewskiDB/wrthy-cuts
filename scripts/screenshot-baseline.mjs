// Screenshot baseline: full-page screenshots of each page at phone, tablet and
// desktop widths. Run inside Playwright's Docker image so fonts render exactly
// as they do in CI (Linux). See scripts/screenshot-baseline.sh.
//
// Usage (inside the container): node screenshot-baseline.mjs <outDir> [baseUrl]

import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.argv[2] ?? "tests/visual/baseline-old";
const baseUrl = (process.argv[3] ?? "https://www.houseofwrthy.com").replace(/\/$/, "");

const pages = [
  { name: "home", path: "/" },
  { name: "barbers", path: "/barbers.html" },
  { name: "book", path: "/book.html" },
];
const viewports = [
  { name: "phone", width: 390, height: 844 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 900 },
];

mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch();
for (const vp of viewports) {
  // reducedMotion: the site's CSS then shows scroll-reveal content immediately,
  // so full-page shots don't capture invisible, not-yet-revealed sections.
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  for (const p of pages) {
    await page.goto(baseUrl + p.path, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    // The Square booking iframe is third-party and changes between loads, so it is masked.
    const file = join(outDir, `${p.name}-${vp.name}.png`);
    await page.screenshot({
      path: file,
      fullPage: true,
      animations: "disabled",
      mask: [page.locator("iframe")],
    });
    console.log(`Saved ${file}`);
  }
  await context.close();
}
await browser.close();
