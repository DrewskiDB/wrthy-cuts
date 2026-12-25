# Old-site screenshot baseline (Step 2)

Full-page screenshots of the static site at https://www.houseofwrthy.com,
captured 2026-12-25 before the rebuild.

- **Pages:** home, barbers, book
- **Widths:** phone (390px), tablet (768px), desktop (1440px)
- **File names:** `<page>-<width>.png`
- **Captured with:** Playwright 1.66.1 in the official Docker image
  (`mcr.microsoft.com/playwright:v1.66.1-noble`), so the rendering matches CI on Linux.
- **Settings:** reduced motion is on, so scroll-reveal sections show immediately.
- **Square iframe:** the booking embed is masked (pink box), because it's
  third-party and changes on every load.

To recapture: `bash scripts/screenshot-baseline.sh` (Docker Desktop must be running).

Step 17 compares the rebuilt pages against these images.
