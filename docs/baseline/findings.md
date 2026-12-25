# Baseline findings: what's costing points (2026-12-25)

Read alongside [README.md](README.md), the score tables. These are the old
static site's known issues, kept as the "before" picture. Each one says which
rebuild step addresses it.

## Accessibility (95–96 on every page)

**Low-contrast gray text.** `#666666` on a black background is about 3.7:1.
WCAG requires 4.5:1 for small text.
- The footer's bottom line: `© 2026 WRTHY CUTS. All rights reserved.` and
  `Minneapolis, Minnesota` (`.footer-bottom`, `css/style.css:262`). This is on every page.
- "Closed" days in Adrian's hours table (`.hours-list .closed dd`,
  `css/style.css:440`). Book page only.

→ **Step 10:** lighten the gray to pass 4.5:1. It's a deliberate, tiny visual
change, noted at Step 17. axe in CI then keeps it from regressing (Step 16).

## Best Practices (77 on the book page; 100 elsewhere)

**Third-party cookies from the Square booking iframe**, including Square's
own page and Google reCAPTCHA inside it. These come from Square, not our code.

→ It stays at 77 while the Square embed is there. It's fixed in **Step 52**,
when our own booking replaces Square. Lighthouse CI minimums for `/book` must
allow this until then.

## Performance (91–100)

**Render-blocking requests (est. 270–730 ms on mobile).** The Google Fonts
stylesheet and `style.css` block the first paint.
→ **Step 10:** `next/font` serves the fonts from our own domain with no
blocking request. Next.js handles CSS loading.

**Images aren't optimized (est. 234–425 KiB savings on the home page).**
- Every image is a full-size JPG/PNG.
- No modern formats (WebP/AVIF).
- No responsive sizes, no `width`/`height`.
- `Barber-lounge.jpg` alone is 290 KB.

→ **Steps 12–14:** `next/image` serves correctly sized WebP/AVIF automatically.

**LCP image found late.** The main image isn't prioritized, which hurts the
barbers page most on mobile (LCP 3.3 s, Performance runs 84–92).
→ **Step 13:** mark the first barber photo as priority (`priority` on `next/image`).

## Fine as is

- SEO: 100 on every page.
- Total Blocking Time: 0 ms on every page. The site has almost no JavaScript.
- Layout shift (CLS): ~0 everywhere.

## Takeaway for the rebuild

The old site is already fast. **The goal for Phase 1 is "no worse, and fix the
specific items above," not a dramatic jump.** Realistic targets after the
rebuild:
- Accessibility 100
- barbers mobile Performance steadier in the high 90s
- home page images several hundred KB lighter
- Best Practices on `/book` stays at 77 until Square is removed (Step 52)
