# Content inventory: old static site (Step 3)

Every fact, link, image and meta tag on the site as of 2026-12-25 (`master` @
`7447e57`). This is the source for `src/data/shop.ts` (Step 9) and the page
copy (Steps 11–15). **Text is copied exactly**, including typos and odd
spacing, so nothing changes by accident. Anything that should change is listed
in §8 for a deliberate decision.

---

## 1. Shop facts → `Shop` in the data file

| Field | Value | Appears on |
|---|---|---|
| Name (brand) | WRTHY CUTS | header, footer, all pages |
| Full name | WRTHY Cuts Barber Lounge | home About copy, logo, og:image alt |
| Street | 12058 Central Ave NE | footer ×3, book sidebar |
| City / state / zip | Minneapolis, MN 55434 | footer ×3, book sidebar |
| Maps link | `https://maps.google.com/?q=12058+Central+Ave+NE,+Minneapolis,+MN+55434` | footer ×3, book sidebar |
| Phone (display) | (763) 402-3562 | home hero, footer ×3 |
| Phone (link) | `tel:+17634023562` | same |
| Shop Instagram | @wrthycutsbarberlounge → `https://www.instagram.com/wrthycutsbarberlounge` | footer ×3 |
| Timezone | America/Chicago (not on the page; implied by Minneapolis) | — |
| Brand founded | 2013 (as a clothing brand) | home About copy |

### Shop hours (footer, identical on all 3 pages)

| Day | Hours | Exact footer text |
|---|---|---|
| Mon–Fri | 10:00–19:00 | `Mon-Fri · 10am - 7 pm` |
| Saturday | 10:00–15:00 | `Saturday · 10am - 3 pm` |
| Sunday | closed | `Sunday · Closed` |

---

## 2. Barbers → `Barber[]` in the data file

The order is as it appears on the page. All barbers except the owner book
through Booksy, and every Booksy URL ends in `?utm_medium=c2c_referral`.

| # | Slug (proposed) | Display name | Real name | Tag | Photo (current file → proposed) | Booking | Card `data-delay` |
|---|---|---|---|---|---|---|---|
| 1 | `wrthy-cuts` | WRTHY CUTS | Adrian | Owner | `barbers/Adrian-wrthy.JPG` → `adrian.jpg` (900×1164) | `book.html` (Square, see §5) | — |
| 2 | `mafia-cuts` | Mafia Cuts | Brian | — | `barbers/Mafia-cut.JPG` → `mafia-cuts.jpg` (900×1350) | `https://booksy.com/en-us/dl/show-business/1013564?utm_medium=c2c_referral` | — |
| 3 | `ghost-fades` | Ghost Fades | David | — | `barbers/Ghost-fades.jpeg` → `ghost-fades.jpg` (1202×676, **landscape**) | `https://booksy.com/en-us/dl/show-business/800208?utm_medium=c2c_referral` | 1 |
| 4 | `diego-the-barber` | Diego the Barber | Diego (C9) | — | `barbers/Diego.JPEG` → `diego.jpg` (900×1200) | `https://booksy.com/en-us/dl/show-business/1203513?utm_medium=c2c_referral` | 2 |
| 5 | `blendzbyrozay` | BlendzByRozay | Ridwan | — | `barbers/Blendzbyrozay.JPG` → `blendzbyrozay.jpg` (900×1600) | `https://booksy.com/en-us/dl/show-business/1143148?utm_medium=c2c_referral` | — |
| 6 | `fernando-cutz` | Fernando Cutz | Fernando (C9) | — | `barbers/Fernando.JPG` → `fernando.jpg` (900×1317) | `https://booksy.com/en-us/dl/show-business/1593079?utm_medium=c2c_referral` | 1 |
| 7 | `malthabarber` | Malthabarber | Malik (C9) | — | `barbers/Malthabarber.jpg` → `malthabarber.jpg` (900×1422) | `https://booksy.com/en-us/dl/show-business/1458110?utm_medium=c2c_referral` | 2 |

**The old page shows the real name only for Adrian, Brian, David and Ridwan.**
Diego and Fernando had names only in alt text, and Malthabarber had none. As of
2026-12-25, all seven first names are known (C9). **The site uses first names
only**, the same as the four already shown. Last names aren't stored in this
public repo.

### Exact alt text and aria-labels

| Barber | Image alt | Card link aria-label |
|---|---|---|
| WRTHY CUTS | Adrian — owner and barber at WRTHY CUTS | Book with Adrian, owner of WRTHY CUTS |
| Mafia Cuts | Brian — Mafia Cuts barber at WRTHY CUTS | Book with Brian (Mafia Cuts) on Booksy (opens in new tab) |
| Ghost Fades | David — Ghost Fades barber at WRTHY CUTS | Book with David (Ghost Fades) on Booksy (opens in new tab) |
| Diego the Barber | Diego — barber at WRTHY CUTS | Book with Diego on Booksy (opens in new tab) |
| BlendzByRozay | Ridwan — BlendzByRozay barber at WRTHY CUTS | Book with Ridwan (BlendzByRozay) on Booksy (opens in new tab) |
| Fernando Cutz | Fernando — barber at WRTHY CUTS | Book with Fernando on Booksy (opens in new tab) |
| Malthabarber | Malthabarber — barber at WRTHY CUTS | Book with Malthabarber on Booksy (opens in new tab) |

**Pattern for the component:**
- image alt: `<realName or displayName> — <displayName> barber at WRTHY CUTS`.
  When the real name is missing, or the display name contains it, it's
  shortened to `<name> — barber at WRTHY CUTS`. The owner gets `owner and barber`.
- link aria-label: `Book with <realName> (<displayName>) on Booksy (opens in new tab)`.

**The whole card is one link**, and the card's CTA text is `Book Now →`.
Booksy links open in a new tab (`target="_blank" rel="noopener"`). The
owner's card links within the site (same tab).

---

## 3. Adrian (owner) → extra `Barber` fields + `Service[]`

| Field | Value |
|---|---|
| Personal Instagram | @wrthy → `https://www.instagram.com/wrthy`. **Deactivated as of 2026-12-25.** Live site now links the shop account instead (C2). |
| Phone | (507) 384-9359 → `tel:+15073849359`. Added to the "Find ME" card on 2026-12-25, after this inventory was taken. |
| Hours (book page "My Hours") | Mon–Fri 7am - 7pm · Saturday Closed · Sunday Closed |
| Square booking (iframe src) | `https://book.squareup.com/appointments/p2s5yp40m4pj1m/location/970FZCXAVTRGA?buttonTextColor=ffffff&color=000000&locale=en&referrer=so` |
| Square booking (fallback link) | `https://book.squareup.com/appointments/p2s5yp40m4pj1m/location/970FZCXAVTRGA` |
| Services and policy | **Not on the site yet.** From his booking page, recorded in DESIGN.md §10 (Step 25) |

Exact hours-table text: `Monday`…`Friday` → `7am - 7pm`; `Saturday`, `Sunday` → `Closed` (rows with class `closed`).

---

## 4. Page copy

### Header (identical on every page)
- Brand link: `WRTHY CUTS` → home (aria-label `WRTHY CUTS — Home`)
- Nav: `Home` → `index.html` · `About` → `index.html#about` · `Book Now →` → `barbers.html` (aria-label `Book your appointment at WRTHY CUTS`)
- `aria-current="page"`: on Home when on the home page, and on Book Now when on the barbers page. The book page marks none.
- The phone layout hides Home and About, so only the brand and Book Now show (see screenshots).

### Home (`index.html`)
- **Hero:** logo image `wrthycutsBL-gold-hero.PNG` (1646×1040), alt `WRTHY CUTS Barber Lounge logo on black background`
- **Hero buttons:** `Book Now →` → `barbers.html` · `(763) 402-3562` → `tel:+17634023562` (ghost style, aria-label `Call WRTHY CUTS at 763-402-3562`)
- **About** (`#about`):
  - eyebrow `Our Story`
  - heading `WRTHY Brand ` (with a trailing space)
  - photo `Barber-lounge.jpg` (1200×1600), alt `The barber behind WRTHY CUTS at work in the shop`
- **About paragraph 1:**
  > Established in 2013, WRTHY was created to be more than a clothing brand. It was created to represent a way of life. WRTHY is a backwards acronym for Young, Humble, Thriving, Respectable, Winners. A mindset rooted in staying humble, striving to be the best at what you do, earning the respect of those around you, and becoming worthy of whatever success and abundance life brings. Designed to transcend demographics, generations, and environments, WRTHY represents the idea that you should be able to walk into any room from the church to the club and still know who you are.
- **About paragraph 2:**
  > Today, that vision has evolved beyond apparel into WRTHY Cuts Barber Lounge, where style, grooming, confidence, and community come together. We believe being properly groomed is more than looking good. It's about feeling good, carrying yourself with confidence, and showing up as the best version of yourself. From what you wear to how you carry yourself, WRTHY exists to inspire positivity, self-worth, and the mindset to be WRTHY in the world.

### Barbers (`barbers.html`)
- eyebrow `The Team` · h1 `Select Your Barber`
- intro: `Choose who you want behind the chair, then book directly on their page.`
- Grid list, aria-label `List of barbers`, cards as in §2.

### Book (`book.html`)
- eyebrow `Appointments` · h1 `Book WRTHY`
- intro: `Pick your service and a time that works. You'll get a confirmation and a reminder before your appointment.`
- Square iframe:
  - title `Book an appointment at WRTHY CUTS — Square Appointments scheduling widget`
  - `loading="lazy"`, min-height 600px
- Fallback text: `Trouble loading? ` + [`Open the booking page directly`](Square fallback link) + ` or message ` + [`@wrthy on Instagram`](https://www.instagram.com/wrthy) + `.`
- Sidebar (aria-label `Shop information`):
  - Card `Find ME`: 📍 address and maps link · 📸 `@wrthy on Instagram`
  - Card ` My Hours` (with a leading space): the hours table from §3
- Inline styles on this page: the iframe wrapper margin, the fallback paragraph and its links. These move to CSS in the rebuild.

### Footer (identical on all 3 pages; a component in the rebuild)
- Brand `WRTHY CUTS` + tagline `Precision cuts and clean fades in Minneapolis, Minnesota.`
- `Visit`: address → maps link
- `Shop Hours`: the three lines from §1
- `Connect`: `@wrthycutsbarberlounge on Instagram` · sub-heading `Phone` · `(763) 402-3562`
- Bottom: `© <year> WRTHY CUTS. All rights reserved.` · `Minneapolis, Minnesota`. JavaScript sets the year to the current year.

---

## 5. Meta tags (per page)

Shared on every page:
- `og:site_name` = `WRTHY CUTS`
- `og:type` = `website`
- `og:image` = `https://www.houseofwrthy.com/assets/img/og-image.jpg` (1200×630)
- `og:image:alt` = `WRTHY CUTS Barber Lounge gold logo on black`
- `twitter:card` = `summary_large_image`
- favicon = `assets/img/wrthycutsBL-gold-hero.PNG`
- Google Fonts: Oswald 500/600/700 and Hanken Grotesk 400/500/700, `display=swap`

| Page | `<title>` | meta description | og:title | og:description | og:url |
|---|---|---|---|---|---|
| Home | House of WRTHY | WRTHY CUTS is a barbershop in Minneapolis, MN. Precision cuts, beard work, and clean fades. Book your appointment online. | WRTHY CUTS | Precision cuts, beard work, and clean fades. Book online. | `https://www.houseofwrthy.com/` |
| Barbers | Barbers | Meet the barbers at WRTHY CUTS in Minneapolis, MN. Select your barber and book your appointment online. | Select Your Barber — WRTHY CUTS | Meet the barbers at WRTHY CUTS in Minneapolis, MN and book with the one you want. | `https://www.houseofwrthy.com/barbers.html` |
| Book | Book WRTHY | Book your appointment at WRTHY CUTS in Minneapolis, MN. Choose your service and time online. | Book WRTHY — WRTHY CUTS | (same as description) | `https://www.houseofwrthy.com/book.html` |

---

## 6. Behavior (`js/main.js`)

1. **Sticky header:** gets the class `scrolled` (solid background) after 40px of scroll.
2. **Scroll reveal:** `.reveal` elements fade and slide in once, at 15%
   visibility. Falls back to showing everything without
   IntersectionObserver. The CSS shows everything when reduced motion is on.
   Stagger delays: `data-delay` 1/2/3 = 0.08/0.16/0.24s.
3. **Footer year:** set to the current year.

---

## 7. Assets

| File | Size | Used for | In the rebuild |
|---|---|---|---|
| `assets/img/wrthycutsBL-gold-hero.PNG` | 1646×1040, 48 KB | Hero logo **and** favicon | `public/logo.png` + a proper small favicon |
| `assets/img/Barber-lounge.jpg` | 1200×1600, 290 KB | About photo | `public/barber-lounge.jpg` via `next/image` |
| `assets/img/og-image.jpg` | 1200×630, 49 KB | Link previews | `public/og-image.jpg` (same URL path changes, see D16) |
| `assets/img/barbers/*` | see §2 | Barber cards | `public/barbers/<slug>.jpg`, lowercase |

---

## 8. Issues found: decide before or during the rebuild

These are **not** fixed silently. Each one needs a yes/no, from Drew or
Adrian where marked, at the step listed.

| # | Issue | Suggestion | Step |
|---|---|---|---|
| C1 | **About photo alt text is wrong.** It says "The barber behind WRTHY CUTS at work in the shop", but the photo is the empty shop interior with no person in it. | **Decided (Drew, 2026-12-25):** `Interior of barbershop`. **Fixed on the live site the same day.** | 12 |
| C2 | **@wrthy is Adrian's personal Instagram, and it's currently deactivated.** The book page links to it twice: the "Find ME" card and the "Trouble loading?" fallback. Both are labeled "Follow WRTHY CUTS on Instagram", and both lead to a dead page today. | Until he reactivates it, point both at the shop's @wrthycutsbarberlounge instead. In the data file, Adrian's `instagram` is left empty, so the profile shows no Instagram button. When he reactivates, set it back, labeled `Follow Adrian (@wrthy) on Instagram (opens in new tab)`. **Fixed on the live site (2026-12-25)**: both links now go to @wrthycutsbarberlounge. | 14 |
| C3 | **Page titles are inconsistent.** Home is "House of WRTHY" while og:title is "WRTHY CUTS". The barbers title is just "Barbers". Google currently shows the home page as lowercase "wrthy cuts". | The Google Business Profile name is `WRTHY CUTS BARBER LOUNGE`. Match it: home `WRTHY CUTS Barber Lounge \| Barbershop in <city>, MN`, other pages `<Page> \| WRTHY CUTS`. Keep "House of WRTHY" as `og:site_name`. Waiting on C12 for the city. | 15 (or live now) |
| C12 | **City mismatch.** Google's profile says **Blaine, MN 55434**, but the site says **Minneapolis, MN 55434** everywhere: the address, the tagline, the meta description and the footer. 55434 is a Blaine ZIP. Google trusts a business more when its name, address and phone match everywhere. | Use **Blaine, MN 55434** in the address. The tagline can keep the regional pitch, e.g. "Precision cuts and clean fades in Blaine, just north of Minneapolis." Drew and Adrian to decide. | live fix or 9 |
| C4 | **The book page promises a confirmation and a reminder.** True with Square today. Must stay true when our booking replaces Square. | Keep it as is; Phase 4 Steps 44–45 deliver it | 14, 44 |
| C5 | **Inconsistent hours formatting:** `10am - 7 pm` (with a space before "pm") vs `7am - 7pm`. | Generate both from the data with one format: `10am – 7pm` | 11 |
| C6 | **Stray spaces:** `WRTHY Brand ` and ` My Hours`. | Trim them (invisible change) | 12, 14 |
| C7 | **The favicon is the 1646px hero logo**, which is heavy and blurry at small sizes. | Generate a proper favicon set from the logo | 15 |
| C8 | **Square IDs are in the HTML.** They're public booking URLs, safe by design, and will be removed at Step 52. | Keep them in the data file as the `booking.url` | 9 |
| C9 | **Diego, Fernando and Malthabarber showed no real name.** | **Answered (Drew, 2026-12-25):** Diego, Fernando, Malik. Show first names on cards like the others, and confirm with each at the Step 24 bio approval. Last names are known to Drew but deliberately left out of the site and this public repo. | 13, 24 |
| C10 | **First-person headings on `/book`** ("Find ME", "My Hours") are fine for Adrian's page, but they become his profile page (D15). | Keep, unless Adrian wants a change | 14 |
| C11 | **The Ghost Fades photo is landscape** (1202×676) while all the others are portrait, so the card crops it differently. | Keep the current crop (`object-fit`). Ask David for a portrait photo at Step 24 | 13, 24 |
