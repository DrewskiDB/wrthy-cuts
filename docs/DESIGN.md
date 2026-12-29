# WRTHY CUTS — Rebuild Design Doc

**Status:** Draft · **Started:** 2026-12-24 · **Owner:** Drew (sole developer)
**Live site:** https://www.houseofwrthy.com

---

## 1. Goals

Rebuild the WRTHY CUTS website as a modern, tested web app that the business can
grow into, and that Adrian can update himself.

1. **Rebuild in Next.js and TypeScript with no visible change** to customers.
2. **Add testing and CI** so a bug is caught before it reaches the live site.
3. **Add features that help customers:** Open Now badge, barber profiles,
   Adrian's services and prices, and better Google search results.
4. **Measure how people use the site** with analytics, and make decisions from it.
5. **Let Adrian edit the site himself** (admin dashboard).
6. **Give Adrian his own booking system** to replace Square Appointments.

### Principles

- **Business wins.** When a portfolio feature and the business conflict, the
  business wins. No feature ships just to look good on a résumé.
- **Booking stays one tap away.** Nothing we add may put an extra step between a
  customer and a barber's Book Now.
- **One source of truth.** Every fact (hours, barbers, links, prices) lives in
  exactly one place.
- **Small, shippable steps.** Every step leaves the site working, so work can
  stop at any point.
- **Measure before and after.** Record a baseline before changing things, so
  improvements are proven rather than claimed.
- **Free tiers.** Use only free plans unless a feature truly needs a paid one
  (expected: Twilio in Phase 5).

### Out of scope

- The WRTHY clothing store (separate project).
- Online payments. Adrian is paid in person, in cash or by card or tap after the
  cut. Stripe is not part of this project.
- Booking for barbers other than Adrian. They keep using Booksy.
- Photos of haircuts hosted on our site (see §4, decision D9).

---

## 2. Current state (before the rebuild)

| | |
|---|---|
| Stack | Plain HTML, CSS and JS. No build step and no dependencies. |
| Hosting | GitHub Pages, from the `master` branch. The repo is **public**. |
| Domain | `houseofwrthy.com`: registrar DreamHost, DNS on Cloudflare (DNS-only), `CNAME` file → `www.houseofwrthy.com` |
| Pages | `index.html` (home), `barbers.html` (barber picker), `book.html` (Adrian's page) |
| Size | ~1,000 lines total: 3 pages, `css/style.css` (466 lines), `js/main.js` (30 lines) |

**Content:**
- **Shop hours:** Mon–Fri 10am–7pm, Sat 10am–3pm, Sun closed. Copied by hand
  into all three footers, which is how the earlier hours bug happened.
- **Adrian's own hours** (book page): Mon–Fri 7am–7pm, Sat and Sun closed.
  These differ from the shop hours **on purpose**.
- **Barbers (7):**
  - WRTHY CUTS (Adrian, owner) → `book.html`, which embeds Square Appointments
  - Mafia Cuts (Brian), Ghost Fades (David), Diego the Barber, BlendzByRozay
    (Ridwan), Fernando Cutz, Malthabarber → each links to their own Booksy page
- **Contact:** 12058 Central Ave NE, Minneapolis, MN 55434 · (763) 402-3562 ·
  shop Instagram @wrthycutsbarberlounge · Adrian's Instagram @wrthy
- **Design:** black and gold. Gold `#ae7f3b`, fonts Oswald (headings) and Hanken
  Grotesk (body). Design tokens are in `css/style.css`.
- **Already present:** skip link, ARIA labels, alt text, Open Graph and Twitter
  tags, scroll-reveal animation, sticky header.
- **The book page promises** "You'll get a confirmation and a reminder before
  your appointment." Square provides this today, so our booking system has to
  as well (Phase 4).

---

## 3. Glossary

| Term | Meaning |
|---|---|
| **Next.js** | A React framework that builds pages into fast static HTML (good for Google) and also has server code for later phases. |
| **TypeScript** | JavaScript with types, which catch mistakes before the code runs. |
| **Vitest** | Runs small automated tests on logic, such as "is the shop open at 7:01pm Monday?" |
| **Playwright** | Opens the real site in a browser and clicks through it like a person, including at phone sizes. |
| **axe** | Scans a page for accessibility problems. Runs inside the Playwright tests. |
| **Lighthouse** | Chrome's audit tool. Gives Performance, Accessibility, Best Practices and SEO scores from 0 to 100. |
| **CI** | GitHub Actions: runs every check automatically on each pull request. |
| **Cloudflare Workers** | Hosting. Runs the site on Cloudflare's network; static files are served free, and server code runs per request. Deploys from GitHub on every push. |
| **OpenNext** | The adapter (`@opennextjs/cloudflare`) that lets a Next.js app run on Cloudflare Workers. |
| **Cloudflare Access** | A login wall Cloudflare puts in front of a site. Used to lock staging and previews so only Drew and Adrian can open them. |
| **Supabase** | A hosted Postgres database with login built in (Phase 3 onward). |
| **PostHog** | Product analytics: clicks, funnels, devices. |
| **CRUD** | Create, Read, Update, Delete: what the admin dashboard does. |
| **JSON-LD** | Data hidden in the page that tells Google the business's hours, address and phone. |
| **OpenTelemetry** | Tracing for backend code: how long requests take and where errors happen (Phase 4). |

---

## 4. Decisions

| # | Decision | Why |
|---|---|---|
| D1 | **Next.js (App Router) + TypeScript** | Pages are pre-built as static HTML, so SEO and link previews stay strong. Server code is built in for the admin and booking phases. In-demand skills. |
| D2 | **Host on Cloudflare Workers** (free now; Workers Paid, $5/month, from Phase 3) | The domain's DNS is already on Cloudflare. No branding is added to the site. Static files are free and unlimited. Next.js runs through OpenNext. Staging and previews can be locked with Cloudflare Access (free up to 50 users). Free plan: 10 ms of CPU per request and 100k requests a day. That's fine for the mostly static Phases 1–2, but likely too tight once admin and booking run server code, so we move to Workers Paid (30 s CPU) at Step 29. Paying also removes any doubt about commercial use, since Cloudflare's docs don't address it for the free plan. **History:** Netlify was chosen first, but its free plan injects a "Powered by Netlify" badge that can't be hidden (found in Step 5, 2026-12-28). Vercel's free plan forbids commercial use, and Vercel Pro is $20/month. *Limits verified against Cloudflare's docs on 2026-12-28.* |
| D3 | **Keep the current CSS and look (black and gold)** | Customers should see no change in Phase 1. Port `style.css` as-is rather than switching to Tailwind; restyling is not the goal. |
| D4 | **One typed data file now, a database later** | `src/data/shop.ts`, shaped like the future database tables, so the Phase 3 switch only changes *where* pages get their data. |
| D5 | **Validate data with Zod** | One schema checks the data file now, the admin forms in Phase 3, and booking input in Phase 4. |
| D6 | **Analytics: PostHog** | Custom events and funnels show which Book Now gets clicked and whether profiles lead to bookings. Vercel Analytics is dropped because we're not on Vercel; Lighthouse CI covers page speed. |
| D7 | **OpenTelemetry deferred to Phase 4** | It traces backend code, and there's no backend until booking exists. |
| D8 | **Testing: Vitest + Playwright + axe + Lighthouse CI** | See §7. |
| D9 | **No haircut photos on our site** | Clients in the photos never agreed to commercial use. Profiles show the barber's own headshot plus a button to their Instagram. |
| D10 | **Book Now goes straight to Booksy from the barber card** | Profiles are optional (tap the photo or name). Booking stays one tap. |
| D11 | **Prices only for Adrian; Booksy links for everyone else** | Each barber sets their own prices in Booksy. Copying them would go stale. Adrian will keep his own up to date in the dashboard. |
| D12 | **Booking system for Adrian only, scheduling only** | Other barbers stay on Booksy. No payments: Adrian is paid in person. Replaces Square Appointments once proven. |
| D13 | **Admin dashboard before booking** | Adrian asked to edit the site himself, so that's the more immediate business need. |
| D14 | **Move hosting before moving code** | Move the *current* static site to Cloudflare first (Step 5), then merge the Next.js rebuild later. Each risk is handled on its own, and a problem is easy to trace. |
| D15 | **Adrian's page stays at `/book`** | It's his booking page and his profile in one. `/barbers/wrthy-cuts` redirects there. |
| D16 | **Old `.html` URLs redirect permanently** | `/index.html`, `/barbers.html` and `/book.html` may be bookmarked, in Google, or in Instagram bios. They must keep working. |
| D17 | **Ask before every commit** | Claude asks "Are we ready to commit?" and waits for a yes. |

---

## 5. Architecture

### 5.1 Stack

| Layer | Choice | From phase |
|---|---|---|
| Framework | Next.js (latest stable, App Router), React, TypeScript | 1 |
| Styling | Existing `style.css` ported as global CSS; `next/font` for Oswald and Hanken Grotesk | 1 |
| Validation | Zod | 1 |
| Tests | Vitest + React Testing Library; Playwright + `@axe-core/playwright`; Lighthouse CI | 1 |
| CI | GitHub Actions | 1 |
| Hosting | Cloudflare Workers (static assets now; Next.js via `@opennextjs/cloudflare` from Step 6), Workers Builds for GitHub deploys | 1 |
| Staging/preview protection | Cloudflare Access (free, ≤ 50 users) | 1 |
| Image optimization | Cloudflare Images via OpenNext (5,000 free transformations/month) | 1 |
| Analytics | PostHog | 2 |
| Database, login, file storage | Supabase (Postgres, Auth, Storage) | 3 |
| Email | Resend (free tier) | 4 |
| Tracing | OpenTelemetry → a free backend (Grafana Cloud or Honeycomb) | 4 |
| SMS | Twilio (paid) | 5 |

### 5.2 Folder structure (target)

```
src/
  app/
    layout.tsx            # <html>, fonts, skip link, Header, Footer
    page.tsx              # Home
    barbers/page.tsx      # Barber picker
    barbers/[slug]/page.tsx   # Barber profile (Phase 2)
    book/page.tsx         # Adrian's page
    admin/...             # Dashboard (Phase 3)
    privacy/page.tsx      # (Phase 4)
    sitemap.ts, robots.ts
  components/             # Header, Footer, BarberCard, HoursList, OpenNowBadge, ...
  data/shop.ts            # Single source of truth (Phases 1–2)
  lib/
    schema.ts             # Zod schemas + TS types
    data.ts               # getShop(), getBarbers()... (reads the file, later the DB)
    hours.ts              # getShopStatus() and time helpers
    analytics.ts          # track() wrapper around PostHog
  styles/globals.css
public/                   # images, favicon, og-image.jpg
tests/
  e2e/                    # Playwright specs
  visual/                 # screenshot comparisons
docs/
  DESIGN.md               # this file
  baseline/               # Phase 0 results
supabase/migrations/      # (Phase 3)
```

### 5.3 Data model

Defined once in `src/lib/schema.ts` as Zod schemas, with TypeScript types
generated from them. The same shapes become database tables in Phase 3.

```ts
type Weekday = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";
type DayHours = { open: string; close: string } | null;   // "10:00" / "19:00", null = closed
type WeeklyHours = Record<Weekday, DayHours>;

type Shop = {
  name: string; phone: string; instagram: string;
  address: { street: string; city: string; state: string; zip: string; mapsUrl: string };
  timezone: "America/Chicago";
  hours: WeeklyHours;                      // shop hours, used by footer + Open Now badge
};

type Barber = {
  slug: string;                            // "mafia-cuts", used in /barbers/[slug]
  displayName: string;                     // "Mafia Cuts"
  realName?: string;                       // "Brian"
  isOwner: boolean;
  photo: string;                           // headshot only (D9)
  bio?: string; specialties?: string[];    // Phase 2
  instagram?: string;
  policy?: string;                         // shown once on their page (Adrian's no-show policy)
  booking: { provider: "booksy" | "square" | "wrthy"; url: string };
  hours?: WeeklyHours;                     // only Adrian's is shown today
  sortOrder: number; active: boolean;
};

type Service = {                           // Adrian's only (D11)
  id: string; barberSlug: string; name: string;
  priceCents: number; durationMin: number; description?: string;
  sortOrder: number; active: boolean;
};
```

**How the data source switches in Phase 3:** pages never import
`data/shop.ts` directly. They call `getShop()` and `getBarbers()` from
`lib/data.ts`. In Phase 3 only the inside of those functions changes, from
reading the file to querying Supabase. Pages, components and tests stay as
they are.

### 5.4 Rendering

- **Phases 1–2:** every page is static, built at deploy time.
- **The Open Now badge** is calculated *in the browser*, so a page built
  yesterday still shows the correct status today.
- **Phase 3:** pages stay cached. When Adrian saves a change, the app tells
  Next.js to rebuild just the affected pages (on-demand revalidation), so
  changes appear within seconds and customers still get fast cached pages.
- **Phase 4:** booking pages and the dashboard are dynamic, rendered on the server.

---

## 6. Environments and workflow

### 6.1 Environments

| Environment | Branch | Address | Database (Phase 3+) | Analytics |
|---|---|---|---|---|
| **Production** | `master` | houseofwrthy.com | Supabase **prod** | PostHog, production only |
| **Staging** | `staging` | staging.houseofwrthy.com | Supabase **test** | off, or tagged as staging |
| **Preview** | any other branch / PR | Cloudflare preview URL (`<branch>-wrthy-cuts.<subdomain>.workers.dev`) | Supabase **test** | off |
| **Local** | any | localhost:3000 | Supabase local or test | off |

- **Staging is for trying things on a phone**, including the admin dashboard
  and booking, without affecting the live site or real data. Adrian gets a test
  login so he can try features before launch.
- **Staging and previews are locked with Cloudflare Access.** Opening them
  asks for an email login, and only Drew's and Adrian's emails are allowed.
  It's free for up to 50 users. Admin pages also have their own login.
- **The test database only ever holds fake data**, loaded by a seed script. No
  real customer names or phone numbers go into it.
- **Only production can be indexed by Google.** Every other environment sends
  `noindex`. It's decided by hostname (only `www.houseofwrthy.com` is
  indexable), so a preview build can never accidentally invite Google in.
- **How it maps onto Cloudflare:** two Workers, each built by Workers Builds from GitHub:
  - `wrthy-cuts` builds from `master` and serves houseofwrthy.com. Preview
    builds of other branches get preview URLs.
  - `wrthy-cuts-staging` builds from `staging` and serves staging.houseofwrthy.com.

  Each Worker has its own variables and secrets, so staging can never use
  production's database keys.

**Before cutover (Step 19):** production is the current static site, which by
then runs on Cloudflare (Step 5). The test site is the `rebuild/nextjs` branch,
deployed to staging.houseofwrthy.com (Step 6).

### 6.2 Branches and the local worktree

```
feature branch ──PR──► staging ──PR──► master
      │                   │               │
 preview link     staging.houseofwrthy.com   houseofwrthy.com
 (CI runs)       (Drew + Adrian check)    (customers)
```

**How a change gets to production:**

1. **Build** the change on its own feature branch, e.g. `feature/open-now-badge`.
2. **Push the branch and open a PR into `staging`.** CI runs every check (§7),
   and Cloudflare builds a preview URL for the branch, behind the Access login.
3. **CI goes green** and the preview looks right → **merge into `staging`**.
   staging.houseofwrthy.com updates within a minute or two.
4. **Check staging on a real phone.** Send Adrian the link if the change
   affects him.
5. **Staging is good → open a PR from `staging` into `master`.** CI runs again
   on this PR.
6. **CI goes green → merge into `master`.** Cloudflare builds and deploys to
   houseofwrthy.com and customers see it.
7. **If something's wrong in production:** roll back to the previous version
   (Cloudflare dashboard → the Worker → Deployments → Rollback, or
   `wrangler rollback`), then fix it through the same flow.

Red CI means no merge, at either step.

- **Until cutover:** all rebuild work happens on `rebuild/nextjs`. `master` stays
  the live static site and is only touched for live fixes.
- **Locally:** a git worktree at `Documents/wrthy-cuts-next` holds
  `rebuild/nextjs`. The existing `Documents/wrthy-cuts` folder stays on `master`
  for quick live fixes, so there's no branch switching mid-work.
- **After cutover:** `master` (production) and `staging` are protected. Changes
  arrive only through pull requests with passing CI.

> **Public repo:** github.com/DrewskiDB/wrthy-cuts is public, so anything pushed
> to any branch, including this doc, can be read on GitHub. See §6.6 for how
> secrets are kept out.

### 6.3 Dev environment

- **OS:** native Windows, with Node 24 and npm, in the worktree at
  `Documents/wrthy-cuts-next`. WSL (Ubuntu 22.04) is installed but not required.
  Moving to WSL later is possible if Windows gets in the way.
- **Docker:** Docker Desktop is installed. It's used for:
  - **Screenshot tests (Steps 2 and 17):** run inside Playwright's official
    Docker image, so screenshots match CI (fonts render differently on Windows
    and Linux).
  - **Local Supabase (Phase 3):** `supabase start` runs a private local
    database in Docker.
- **CI is the Linux check.** GitHub Actions and Cloudflare Workers Builds run
  on Linux, which catches problems Windows hides, such as file names that
  differ only in upper or lower case.
- **OpenNext on Windows:** its docs say "Windows full support is not
  guaranteed." Day-to-day `next dev` works on Windows, and real builds happen
  on Cloudflare's Linux builders. If a local production build
  (`opennextjs-cloudflare build` or `preview`) misbehaves, run it in the
  installed WSL Ubuntu instead.
- **File names are lowercase.** Images are renamed when they move into
  `public/` (e.g. `Adrian-wrthy.JPG` → `adrian-wrthy.jpg`).

### 6.4 Content changes to copy over (until cutover)

Any content fix made on `master` while the rebuild is in progress must also go
into `src/data/shop.ts` on `rebuild/nextjs`. Log each one here and tick it off
once it's copied:

| Date | Change on master | Copied to rebuild? |
|---|---|---|
| 2026-12-25 | Home About photo alt text → `Interior of barbershop` (content.md C1) | ☐ (Step 12) |
| 2026-12-25 | Book page: both @wrthy links → @wrthycutsbarberlounge, because Adrian's account is deactivated (C2) | ☐ (Steps 9, 14) |
| 2026-12-25 | Book page "Find ME" card: added Adrian's phone, (507) 384-9359 → `tel:+15073849359`, aria-label `Call Adrian at 507-384-9359` | ☐ (Steps 9, 14) |

### 6.5 Working agreement

- Claude works one numbered step at a time.
- **Before every commit, Claude asks "Are we ready to commit?"** and waits for a yes.
- **Commit messages use the format `type: short description`**: lowercase
  type, imperative mood ("add", not "added"), no period. For step commits, the
  step number goes in parentheses at the end.

  | Type | Use for | Example |
  |---|---|---|
  | `feat` | a new feature customers or Adrian can see | `feat: add open now badge (Step 22)` |
  | `fix` | a bug fix | `fix: correct saturday closing time` |
  | `docs` | docs only | `docs: add lighthouse baseline (Step 1)` |
  | `test` | tests or test baselines | `test: add old-site screenshot baseline (Step 2)` |
  | `refactor` | code change with no behavior change | `refactor: move hours logic into lib/hours` |
  | `style` | CSS/visual tweaks, formatting | `style: lighten footer gray for contrast` |
  | `perf` | speed improvements | `perf: serve barber photos with next/image` |
  | `ci` | GitHub Actions, Lighthouse CI, Cloudflare/Wrangler config | `ci: run playwright on pull requests` |
  | `chore` | tooling, dependencies, setup | `chore: scaffold next.js app (Step 6)` |
- After each step, Claude reports in this format:

```markdown
### Step N done: [name]

**What it does, in plain words:** 1–2 sentences on what this piece does and why the feature needs it.

**Files changed:**
- `path/to/file.ts:12-30`: what changed there, in one line
- `path/to/file.spec.ts`: what the tests check

**How it connects:** what uses this piece, and what it uses.

**Tested:** what I ran and the result, and anything I *couldn't* test and why.

**Commit:** the commit ID and message, pushed or not.

**Decisions I made:** any choice not already in this doc, so you can push back.

**Next:** the next step, and whether I need anything from you first.
```

- Any decision that changes this doc gets written back into it (§4 or the
  relevant phase), so the doc stays accurate.
- **Before asking "Are we ready to commit?", Claude runs the secrets check
  (§6.6)** and reports the result in the question. Example: "Secrets check
  clean, no `.env` files staged."

### 6.6 Keeping secrets out of the repo

The repo is public, and a leaked key can be copied within minutes of a push.
Deleting it in a later commit doesn't help, because git history keeps it. Defense in layers:

| Layer | What it does | Set up in |
|---|---|---|
| **`.gitignore`** | Ignores `.env`, `.env.*` and `.env*.local`, but keeps `!.env.example` | Step 6 |
| **`.env.example`** | Committed list of every variable name with **fake** values, so it's clear what's needed without showing real values | Step 6 |
| **Pre-commit hook (gitleaks)** | Scans staged changes on every commit and **blocks the commit** if it finds something that looks like a key. Runs through `lefthook` or `husky`. | Step 6 |
| **gitleaks in CI** | Scans every PR again, in case the hook was skipped on some machine | Step 8 |
| **GitHub secret scanning + push protection** | GitHub rejects pushes that contain known key formats (Stripe, Twilio, Supabase and others). Free for public repos; confirm it's on in repo Settings → Code security. | Step 6 |
| **Env validation** | `src/lib/env.ts` checks every variable with Zod when the app starts or builds. A missing or misnamed variable fails the build instead of breaking the site quietly. | Step 9 |
| **`server-only` guard** | Code that uses secret keys imports the `server-only` package, so the build fails if that code is ever pulled into the browser bundle | Phase 3 |
| **Claude's pre-commit check** | Before every commit: run gitleaks, confirm no `.env*` file (other than `.env.example`) is staged, and skim the diff for keys, tokens, passwords, customer data or private emails | Every commit |

**The `NEXT_PUBLIC_` rule:** any variable starting with `NEXT_PUBLIC_` is
**sent to every visitor's browser**. Only values that are safe to be public go there:

| OK to be public (`NEXT_PUBLIC_`) | Never public (server only) |
|---|---|
| PostHog project key | Supabase **service role** key |
| Supabase URL and **anon** key (protected by row-level security) | Resend API key |
| Turnstile site key | Turnstile secret key, Twilio auth token |

**Where real keys live:**
- your machine: `.env.local`, git-ignored
- Cloudflare: Worker variables and secrets, set separately on the production and staging Workers
- GitHub Actions: repository secrets

They never go in code, commit messages, PR descriptions or this doc.

**If a key ever leaks:** **rotate it immediately** (create a new key and revoke
the old one) in the service's dashboard. Removing it from git doesn't make
the old key safe again. Then update the Cloudflare secrets and `.env.local` with the new key.

---

## 7. Testing strategy

| Layer | Tool | What it covers | Runs |
|---|---|---|---|
| Types and lint | `tsc`, ESLint | type errors, common mistakes | every PR |
| Logic | Vitest | `getShopStatus`, data validation, slot generation (Phase 4), Zod schemas | every PR |
| Components | Vitest + React Testing Library | components render the right content from data | every PR |
| End to end | Playwright | every page loads, navigation works, every Book Now `href` matches the data, tel/maps links work; phone (390px) and desktop sizes | every PR |
| Accessibility | axe (in Playwright) | zero violations on every page | every PR |
| Visual | Playwright screenshots | the rebuild matches the old site (Phase 1); after cutover, catches unintended visual changes | every PR |
| Performance | Lighthouse CI | scores must stay at or above the baseline, within a small margin | every PR |
| Database security | Vitest against the test DB | anonymous users can read public data and can't write anything (Phase 3) | every PR |
| Concurrency | integration test | two simultaneous bookings for the same slot: exactly one succeeds (Phase 4) | every PR |

**Rule:** CI must pass before merging into `staging` or `master`.

---

## 8. Analytics plan (PostHog)

**Setup:** cookieless mode (in-memory persistence) so no cookie banner is
needed. Session replay masks all form inputs. Production only.

| Event | Properties | Answers |
|---|---|---|
| `$pageview` | built in | Which pages get visited; phone vs desktop |
| `book_click` | `barber`, `source` (`card` / `profile` / `header`) | Which barber gets the most booking interest |
| `profile_view` | `barber` | Do people open profiles at all? |
| `call_click` | `source` | How many people call instead of booking online |
| `directions_click` | `source` | Interest from people planning to visit |
| `instagram_click` | `account` | Is Instagram driving interest? |
| `booking_started` / `booking_completed` | `service` | (Phase 4) Where people drop out of booking |

**Dashboard:** Book clicks by barber · profile → book funnel · device split ·
top pages.

**Review point:** 30 days after profiles launch, decide whether to keep or cut
them based on the funnel (D10).

---

## 9. Phases and steps

Steps are numbered across all phases, so each step report ("Step N done")
matches one entry here. **Done when** is the checklist for finishing a step.

### Phase 0 — Baseline

Record where the site is today, before changing anything.

**Step 1: Lighthouse baseline.** Run Lighthouse on all 3 pages, mobile and
desktop, 3 runs each, and keep the median. Save the reports to `docs/baseline/`
and a summary table to `docs/baseline/README.md`.
*Done when:* 12 median scores (3 pages × 4 categories, mobile) plus desktop are recorded.

**Step 2: Screenshot baseline.** A small Playwright script captures each live
page at 390px, 768px and 1440px wide. Save the images to `tests/visual/baseline-old/`.
*Done when:* 9 screenshots are saved.

**Step 3: Content inventory.** List every piece of content in
`docs/baseline/content.md`: text, links, hours, images, meta tags and alt text.
This becomes the source for the data file.
*Done when:* every link and fact on the current site is in the list.

**Step 4: Accounts (Drew).** A Cloudflare account (already exists, since it
holds the DNS) and a PostHog project. Supabase waits until Phase 3.
*Done when:* both accounts exist. **Done 2026-12-28.** A Netlify account was
also created, then dropped when hosting moved to Cloudflare (D2).

### Phase 1 — Rebuild, same look

**Step 5: Move the current static site to Cloudflare (no content change).**
1. Create a Worker named `wrthy-cuts` from the GitHub repo (Workers Builds),
   with production branch `master`, serving the repo's files as static assets.
   The only repo change is a small Wrangler config (plus an ignore list so
   `README.md`, `CNAME` and dotfiles aren't served); no page changes. The exact
   config is decided at this step, from Cloudflare's current docs.
2. Check it on its `workers.dev` address: every file byte-identical to the live
   site, no injected scripts, and screenshots identical.
3. Attach `houseofwrthy.com` and `www.houseofwrthy.com` as the Worker's custom
   domains. That replaces the GitHub Pages DNS records, and **the records
   become proxied (orange cloud)**, which Workers custom domains require. Keep
   `www` as the main address, with the bare domain redirecting to it, as today.
4. Confirm HTTPS on both, re-run Lighthouse once as a sanity check, then turn
   off GitHub Pages.

*Rollback:* remove the custom domains and restore the GitHub Pages records:
A `185.199.108.153`, `.109`, `.110`, `.111` on the bare domain, and `www`
CNAME `drewskidb.github.io`, all DNS-only. TTL was 300 s.
*Do the switch (3) when the shop is closed.*
*Done when:* houseofwrthy.com is served by Cloudflare over HTTPS and looks identical.

**Step 6: Branch, worktree, Next.js scaffold.** Create the `rebuild/nextjs`
branch and a worktree at `Documents/wrthy-cuts-next`. Scaffold the app with
create-next-app (App Router, TypeScript, ESLint, `src/`, no Tailwind). Add
Prettier. Add the OpenNext Cloudflare adapter (`@opennextjs/cloudflare`,
which needs Next.js 15 latest or 16). Create the `wrthy-cuts-staging` Worker
(Workers Builds, building `rebuild/nextjs` until cutover) on
staging.houseofwrthy.com, and put **Cloudflare Access** in front of staging
and preview URLs with Drew's and Adrian's emails allowed. Update the README
with dev instructions.
Secrets safety (§6.6):
- `.gitignore` rules for every `.env` file
- a committed `.env.example`
- a gitleaks pre-commit hook
- GitHub push protection turned on

*Done when:* the empty app runs locally and on staging, staging asks for the
Access login, and a test commit containing a fake key is blocked by the hook.

**Step 7: Test tooling.** Set up Vitest, React Testing Library, Playwright and
axe, with one passing example test for each.
*Done when:* `npm test` and `npm run test:e2e` both pass.

**Step 8: CI.** A GitHub Actions workflow runs a gitleaks scan, lint,
typecheck, Vitest, build and Playwright on every pull request.
*Done when:* a test PR shows green checks.

**Step 9: Data file and schema.** Write `lib/schema.ts` (Zod) and
`data/shop.ts`, filled from the Step 3 inventory, plus `lib/data.ts`
accessors and `lib/env.ts`, which validates environment variables (§6.6). Vitest checks that:
- slugs are unique
- booking URLs are HTTPS
- closing time is after opening time
- every photo file exists
*Done when:* the data validates and the tests pass.

**Step 10: Global styles and fonts.** Port `style.css` to `styles/globals.css`
and load the fonts with `next/font`. The root layout has the skip link and
`<main id="main-content">`.
*Done when:* an empty page has the correct colors, fonts and skip link.

**Step 11: Header and Footer.** Build both as components. The footer reads the
shop hours from the data, which ends the three hand-copied footers. Rebuild the
sticky-header scroll behavior and scroll-reveal as small client components,
both respecting `prefers-reduced-motion`.
*Done when:* both match the old site, and component tests pass.

**Step 12: Home page.**

**Step 13: Barbers page and `BarberCard`.** Cards are generated from the data.
Book Now links open in a new tab with the correct `aria-label`.

**Step 14: Book page (Adrian).** The Square iframe with its fallback link, plus
a `HoursList` component showing Adrian's hours.
*Done for 12–14 when:* each page matches the old one and its tests pass.

**Step 15: SEO and metadata.** Page titles, descriptions, Open Graph and
Twitter tags through Next.js's metadata API. Also: favicon, `robots.txt`,
`sitemap.xml`, automatic `noindex` outside production, and permanent redirects
from the old `.html` URLs (D16).
*Done when:* tests confirm the tags on every page and the redirects.

**Step 16: End-to-end and accessibility tests.** Cover navigation, every Book
Now `href` (checked against the data), the tel and maps links, phone and
desktop sizes, and an axe scan of every page.
*Done when:* everything passes in CI.

**Step 17: Visual comparison.** Compare against the Step 2 screenshots and fix
real differences. Expect small font-rendering differences, so set a tolerance
rather than demanding a pixel-perfect match.
*Done when:* every page is within tolerance, or each remaining difference has a reason written down.

**Step 18: Lighthouse CI.** Add it to GitHub Actions, with minimum scores set
from the Step 1 baseline.
*Done when:* it runs on PRs and passes.

**Step 19: Cutover.** Open a PR from `rebuild/nextjs` to `master`, run a final
check on staging, and merge. The `wrthy-cuts` Worker's build switches from
serving static files to the OpenNext build, and deploys the rebuild to production. Then:
- smoke-test the live site on a phone
- create the `staging` branch and switch the `wrthy-cuts-staging` Worker to build from it
- turn on branch protection
- remove the GitHub Pages `CNAME` file and old static files

*Rollback:* roll back the `wrthy-cuts` Worker to its previous version
(Deployments → Rollback, or `wrangler rollback`).
*Done when:* the rebuild is live and the old URLs redirect correctly.

**Step 20: Results.** Run Lighthouse on production, compare it with the
baseline, and record the result in `docs/baseline/results.md`. Update the README.
*Done when:* the before/after table exists.

### Phase 2 — Customer features

**Step 21: Shop status logic.** A pure function in `lib/hours.ts`,
`getShopStatus(now, hours, timezone)`, which returns, for example, "Open until
7pm" or "Closed · opens Monday 10am". It always uses shop hours in Minneapolis
time, not Adrian's personal hours. Vitest covers:
- before opening, the last minute before closing, and right at closing
- closed days, Saturday's early close, and crossing into the next week
- the daylight saving switches
- a visitor in another time zone

*Done when:* all cases pass.

**Step 22: `OpenNowBadge` component.** Calculated in the browser after the page
loads, to avoid stale or mismatched output. Shown in the home hero and the footer.
*Done when:* it shows the correct status, with tests that freeze the time.

**Step 23: LocalBusiness JSON-LD.** Generated from the data file. schema.org has
no BarberShop type, so it uses `HairSalon`, the closest match. Includes
address, phone, hours, geo coordinates and the Instagram profile. A test checks
that the JSON-LD hours match the data. Validate with Google's Rich Results Test.
*Done when:* the validator shows no errors.

**Step 24: Barber profile pages.** `/barbers/[slug]`, built statically from the
data. Each shows a headshot, name, bio, specialties, a Book button and an
Instagram button. On the barber card, the photo and name open the profile
while Book Now still goes straight to Booksy (D10). `/barbers/wrthy-cuts`
redirects to `/book` (D15).
*Content (Q1):* a research agent gathers public info from each barber's
Booksy page and Instagram and drafts bios. Each barber approves their own bio
before it ships. This runs at this step, not earlier, so the info is current.
*Done when:* each barber has a page, and tests cover the links.

**Step 25: Adrian's services and prices.** A `ServiceList` component on `/book`,
reading Adrian's services from the data. Other barbers' cards and profiles say
"See prices & book" (D11).
*Content (Q2):* the three services and Adrian's policy in §10, with the
policy shown once below the list. Still needed: whether "enhancements" is a
paid add-on.
*Done when:* the list renders and its tests pass.

**Step 26: PostHog setup.** A provider in the root layout, cookieless, with
inputs masked, running in production only. Keys go in environment variables.
*Done when:* production page views appear in PostHog, and none come from staging.

**Step 27: Event tracking.** Add the events from §8 through a `track()`
wrapper. Tests confirm each click fires the right event, with PostHog mocked.
*Done when:* the events appear in PostHog with the right properties.

**Step 28: Analytics dashboard.** Build the PostHog dashboard from §8 and set a
reminder for the 30-day profile review.
*Done when:* the dashboard exists and the review date is on the calendar.

### Phase 3 — Admin dashboard

**Step 29: Supabase setup.** First, upgrade Cloudflare to **Workers Paid
($5/month)** (D2), because admin and booking pages run server code that can go
past the free plan's 10 ms CPU limit. Then create two Supabase cloud projects, prod and test. Set up
**local Supabase in Docker:** with Docker Desktop running, `supabase start`
runs a private copy of Postgres, Auth and Storage on your machine (§6.3).
Day-to-day database work and migrations happen locally first, then get applied
to test, then to prod. Add npm scripts (`db:start`, `db:stop`, `db:reset`) and
README instructions. Migrations live in `supabase/migrations/`. Tables: `shop`,
`shop_hours`, `barbers`, `barber_hours`, `services`, `admins`, shaped like the
§5.3 types.
*Done when:* `supabase start` runs locally in Docker, and the migrations apply
cleanly to local, test and prod.

**Step 30: Seed scripts.** A real-data seed generated from `data/shop.ts` for
prod, and a fake-data seed for test.
*Done when:* both databases are populated.

**Step 31: Switch the data source.** `lib/data.ts` now reads from Supabase.
Pages are unchanged and stay cached, with on-demand revalidation (§5.4).
*Done when:* every existing test passes against the database.

**Step 32: Free-tier safety.** Supabase's free plan pauses a project after a
week without activity. A weekly GitHub Actions job pings both projects.
Cached pages keep serving if the database is unreachable.
*Done when:* the ping job runs, and a test confirms pages still load with the database blocked.

**Step 33: Login and permissions.** Supabase Auth with no public sign-up. Only
emails listed in `admins` can log in: Adrian and Drew (Q7). Middleware protects `/admin`.
Row-level security lets anyone read active public data and only admins write.
*Done when:* tests confirm anonymous users can read and can't write.

**Step 34: Admin — shop hours editor.**

**Step 35: Admin — Adrian's services (CRUD).**

**Step 36: Admin — barbers (CRUD).** Add, edit and hide barbers, with photo
upload to Supabase Storage.
*Done for 34–36 when:* the forms validate with the §5.3 Zod schemas, a save
updates the live page within seconds, and the forms work well on a phone.

**Step 37: Admin end-to-end tests.** On the test database: log in, change a
price, and see the new price on the public page.

**Step 38: Adrian tries it on staging.** He gets a test login and his feedback
gets fixed. Write a one-page "How to edit the site" guide for him.
*Done when:* Adrian approves.

**Step 39: Launch admin in production.** Adrian gets a production login. From
now on `data/shop.ts` is used only for seeding.
*Done when:* Adrian has made a real edit himself.

### Phase 4 — Booking (Adrian only, scheduling only)

**Step 40: Booking schema.** Tables: `time_off` and `appointments` (customer
name, phone, email, service, start and end time, status, cancel token).
Adrian's working hours come from `barber_hours`. A Postgres **exclusion
constraint** makes overlapping appointments impossible at the database level,
so double-booking can't happen even if the app has a bug.

**Step 41: Slot generation.**
`getAvailableSlots(date, service, hours, appointments, timeOff, rules)` is a
pure function. Rules cover the earliest booking time (e.g. not within 2
hours), how far ahead people can book, and buffer time between cuts. Heavy
Vitest coverage, including daylight saving.
*Needs from Adrian:* those rules, and his cancellation policy (Q5).
**⏰ Claude asks Drew for these at the start of Phase 4 (Step 40), so they're
ready by this step.**

**Step 42: Booking API.** A server action that validates input with Zod,
re-checks the slot, and inserts the appointment, with the exclusion constraint
as the final guard. Spam protection: a honeypot field plus Cloudflare
Turnstile (free) and rate limiting.

**Step 43: Booking UI on `/book`.** Service → date → time → details → confirm.
Designed for phones first and accessible. Replaces the Square iframe on staging only.

**Step 44: Emails (Resend).** The customer gets a confirmation email with a
cancel link (signed token), and Adrian gets a new-booking email.

**Step 45: Reminders.** A daily Cloudflare Cron Trigger emails the next
day's customers, keeping the current site's promise of a reminder.

**Step 46: Adrian's appointments view.** In `/admin`: today and this week,
block time off, cancel, mark no-show, and **block a customer** (matched by phone
and email) so they can't book again, as his policy says. He can also unblock
them. Booking checks the blocklist in Step 42, and the booking form shows the
policy with a required "I agree" checkbox (Step 43).

**Step 47: Privacy page.** What customer data we store, why, and for how long.
Linked from the booking form.

**Step 48: OpenTelemetry.** Use the Next.js instrumentation hook to trace the
booking API and database calls, sent to a free backend. Build a dashboard of
booking speed and errors. Cloudflare Workers can export traces to OTLP
backends; confirm how that works with OpenNext at this step.

**Step 49: Concurrency test.** Two simultaneous bookings for the same slot:
exactly one succeeds, and the other gets a clear "that time was just taken" message.

**Step 50: Pilot on staging.** Adrian and a few friends book real-looking test
appointments on their phones. Fix their feedback.

**Step 51: Switch over from Square.** On a quiet day Adrian picks, enter his
upcoming Square appointments as blocked time, make the new booking live on
`/book`, and stop taking Square bookings. **Don't run both systems at the same
time:** two separate calendars can double-book him.
*Done when:* real customers are booking through our system.

**Step 52: Retire Square Appointments.** Remove the Square links. If Adrian
pays for Square Appointments, he cancels the plan.

### Phase 5 — Reviews and text reminders

**Step 53: Google reviews.** Confirm who manages the shop's Google Business
Profile. Show its rating and reviews on the site, or at least a "See our
Google reviews" link. Check the cost and free usage of Google's Places API
before building anything on it.

**Step 54: Old Booksy reviews.** His old profile isn't public anymore (Q6),
so this step only happens if Adrian reactivates Booksy long enough to export
the reviews. If he does, show them as a static testimonials section on
`/book`, using first names only. Otherwise skip this step; Step 55 builds new
reviews instead. *Note:* Google ignores reviews a business posts about itself when
deciding search stars, so these help visitors but won't change search results.

**Step 55: Ask for reviews after bookings.** After a completed appointment,
send a follow-up email asking for a Google review. More Google reviews are
what actually improve how the shop shows up in search.

**Step 56: Text reminders (Twilio, paid).** Customers opt in with a checkbox.
US business texting requires **A2P 10DLC registration** before messages are
delivered reliably, so plan for its cost and review time.

### Later (not scheduled)

- Online booking for other barbers, if any of them choose to leave Booksy.
- Optional deposits through Stripe, only if no-shows become a real problem.

---

## 10. Open questions

| # | Question | Status | Needed by |
|---|---|---|---|
| Q1 | Bio, specialties and Instagram handle for each barber | **Plan:** at Step 24, a research agent gathers what's public from each barber's Booksy page (and Instagram, if reachable) and drafts bios. Each barber approves their own bio before it goes live. | Step 24 |
| Q2 | Adrian's services: names, prices, durations | **Answered (2026-12-24)**, see below. Still needed: whether "enhancements (optional)" is a paid add-on. | Step 25 |
| Q3 | Who has access to the Google Business Profile? | **Profile confirmed (2026-12-25):** name `WRTHY CUTS BARBER LOUNGE`, category "Barber shop", **city Blaine, MN** (12058 Central Ave NE, Blaine, MN 55434), 4.8★ from 139 Google reviews. Still open: who can log in and manage it. | Step 53 |
| Q4 | Does Adrian pay for Square Appointments? | **Probably yes**, confirm with Adrian. If so, Step 52 saves him that cost. | Step 52 |
| Q5 | Booking rules: how soon before an appointment people can book, how far ahead, buffer between cuts, cancellation policy | **Partly answered:** the no-show policy is known (see below). Still open: lead time, how far ahead, buffer, cancellation window. **⏰ Claude reminds Drew to ask Adrian at the start of Phase 4.** | Step 41 |
| Q6 | Is Adrian's old Booksy profile still publicly visible? | **No.** Step 54 happens only if Adrian reactivates Booksy. | Step 54 |
| Q7 | Who gets admin logins? | **Answered:** Adrian and Drew only | Step 33 |

**Adrian's services (Q2, from his booking page):**

| Service | Price | Duration | Description |
|---|---|---|---|
| Adult Haircut | $50 | 60 min | Includes: Taper, Bald/Brush fades, comb overs, etc… Razor finish, enhancements (optional) |
| Adult Haircut w Beard Trim | $60 | 60 min | Includes: Taper, Bald/Brush fade, comb overs, etc.. beard Trim, razor finish, enhancements (optional) |
| Line up & Beard Trim | $30 | 30 min | (none; only the policy below) |

**Adrian's policy.** It's repeated on every service on his booking page. On our
site it's stored once (`Barber.policy`) and shown once on `/book`, near the
services and the booking form:

> I prioritize efficiency and respect for both my clients and my own time.
> Therefore ensuring that our interactions are productive and mutually
> beneficial. Furthermore, you are considered a "no show" after 15 minutes of
> tardiness. No show in addition to not communicating the fact will result in
> being blocked.

**What this means for booking (Phase 4):**
- A customer 15 or more minutes late can be marked as a **no-show**.
- A no-show who didn't let Adrian know can be **blocked from booking again**.
- Customers must see the policy, and agree to it, before confirming a booking.

---

## 11. Risks

| Risk | Mitigation |
|---|---|
| The rebuild looks or performs worse than the current site | Phase 0 baseline, visual comparison (Step 17), Lighthouse CI minimums (Step 18) |
| A content fix on `master` gets lost at cutover | §6.4 checklist |
| A hosting move breaks the live site | Move hosting by itself first (Step 5, D14); DNS rollback available |
| The Supabase free plan pauses the database | Weekly ping and cached pages (Step 32) |
| Double-booking | Database exclusion constraint (Step 40), concurrency test (Step 49), no parallel Square period (Step 51) |
| Booking spam | Honeypot, Turnstile, rate limiting (Step 42) |
| Secrets leak through the public repo | Layered defense in §6.6: `.gitignore`, gitleaks hook + CI, GitHub push protection, the `NEXT_PUBLIC_` rule, Claude's check before every commit. If a key leaks, rotate it immediately. |
| Someone outside the team opens staging or a preview | Cloudflare Access login (Drew and Adrian only), `noindex`, admin login, fake data only |
| Free plan terms change (Cloudflare, Supabase, PostHog, Resend) | Re-check terms at the step that adopts each service |
| Server pages exceed the Workers free CPU limit (10 ms per request) | Phases 1–2 are mostly static. Move to Workers Paid ($5/month) at Step 29, before admin and booking exist. |
| OpenNext doesn't fully support Windows | Builds run on Cloudflare's Linux builders and in CI. Local production builds can fall back to WSL Ubuntu (§6.3). |
| A host injects branding or scripts into pages (happened with Netlify) | Step 5 checks that served files are byte-identical to the repo before any DNS change. |
| Customer data | Store the minimum (name, phone, email); privacy page (Step 47) |
