// Lighthouse baseline: runs each page N times on mobile and desktop, keeps the
// median run (by Performance score), and writes a summary table.
//
// Usage:  node scripts/lighthouse-baseline.mjs [baseUrl] [outDir] [runs]
// Default: https://www.houseofwrthy.com  docs/baseline  3
//
// Lighthouse version is pinned so "before" (Step 1) and "after" (Step 20)
// are measured with the same tool.

import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIGHTHOUSE = "lighthouse@13.9.1";
const baseUrl = (process.argv[2] ?? "https://www.houseofwrthy.com").replace(/\/$/, "");
const outDir = process.argv[3] ?? "docs/baseline";
const runs = Number(process.argv[4] ?? 3);

// Old static URLs. After cutover, pass the new paths by editing this list.
const pages = [
  { name: "home", path: "/" },
  { name: "barbers", path: "/barbers.html" },
  { name: "book", path: "/book.html" },
];
const formFactors = ["mobile", "desktop"];
const categories = ["performance", "accessibility", "best-practices", "seo"];

const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];
mkdirSync(join(outDir, "reports"), { recursive: true });
const tmp = join(outDir, ".tmp");
mkdirSync(tmp, { recursive: true });

const rows = [];
for (const page of pages) {
  for (const ff of formFactors) {
    const results = [];
    for (let i = 1; i <= runs; i++) {
      const base = join(tmp, `${page.name}-${ff}-${i}`);
      console.log(`Running ${page.name} (${ff}) ${i}/${runs}...`);
      const args = [
        "--yes", LIGHTHOUSE, baseUrl + page.path,
        "--output=json", "--output=html", `--output-path=${base}`,
        "--chrome-flags=--headless=new", "--quiet",
      ];
      if (ff === "desktop") args.push("--preset=desktop");
      execFileSync("npx", args, { stdio: "inherit", shell: true });
      const json = JSON.parse(readFileSync(`${base}.report.json`, "utf8"));
      results.push({ base, json, perf: json.categories.performance.score });
    }
    // Keep the run whose Performance score is the median.
    const target = median(results.map((r) => r.perf));
    const keep = results.find((r) => r.perf === target);
    const dest = join(outDir, "reports", `${page.name}-${ff}`);
    renameSync(`${keep.base}.report.html`, `${dest}.html`);

    const a = keep.json.audits;
    rows.push({
      page: page.name, ff,
      scores: categories.map((c) => Math.round(keep.json.categories[c].score * 100)),
      allPerf: results.map((r) => Math.round(r.perf * 100)),
      lcp: a["largest-contentful-paint"].displayValue,
      fcp: a["first-contentful-paint"].displayValue,
      tbt: a["total-blocking-time"].displayValue,
      cls: a["cumulative-layout-shift"].displayValue,
      si: a["speed-index"].displayValue,
      version: keep.json.lighthouseVersion,
      fetchTime: keep.json.fetchTime,
    });
  }
}
rmSync(tmp, { recursive: true, force: true });

const date = rows[0].fetchTime.slice(0, 10);
let md = `# Lighthouse results\n\n`;
md += `- **Site:** ${baseUrl}\n- **Date:** ${date}\n- **Lighthouse:** ${rows[0].version}\n`;
md += `- **Method:** ${runs} runs per page per device; the run with the median Performance score is kept.\n`;
md += `- **Full reports:** \`reports/<page>-<device>.html\` (open in a browser)\n\n`;
md += `## Scores (0–100)\n\n| Page | Device | Performance | Accessibility | Best Practices | SEO | All Perf runs |\n|---|---|---|---|---|---|---|\n`;
for (const r of rows) md += `| ${r.page} | ${r.ff} | ${r.scores.join(" | ")} | ${r.allPerf.join(", ")} |\n`;
md += `\n## Speed metrics (median run)\n\n| Page | Device | LCP | FCP | TBT | CLS | Speed Index |\n|---|---|---|---|---|---|---|\n`;
for (const r of rows) md += `| ${r.page} | ${r.ff} | ${r.lcp} | ${r.fcp} | ${r.tbt} | ${r.cls} | ${r.si} |\n`;
md += `\n**What the metrics mean:** LCP = when the biggest thing on screen appears · FCP = when anything first appears · TBT = how long the page is frozen by scripts · CLS = how much things jump around while loading · Speed Index = how fast the page visually fills in.\n`;
writeFileSync(join(outDir, "README.md"), md);
console.log(`\nDone. Summary: ${join(outDir, "README.md")}`);
