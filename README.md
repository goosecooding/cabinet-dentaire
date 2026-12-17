# Cabinet Dentaire El Nour — demo clinic website

A bilingual (French / Arabic, full RTL) website for a **fictional** dental clinic in Algiers.
It is a sales demo: the whole site is driven by one config file, so it can be rebranded
for a new clinic in about an hour.

**Stack:** Next.js 16 (App Router, static generation) · TypeScript · Tailwind CSS 4 ·
next-intl · lucide-react · GSAP (ScrollTrigger, ScrollSmoother, SplitText). No UI kit, no tracking.

---

## Run it

```bash
npm install
npm run dev        # http://localhost:3000  ("/" redirects to /fr)
npm run build      # production build (every page is pre-rendered)
npm start
npm test           # opening-hours, WhatsApp message and form validation tests
npm run lint
npm run format
```

Node 20+ (tests use Node's built-in runner; Node 22.6+ needed for `npm test`).

## Deploy to Vercel (free tier)

1. Push the repo to GitHub.
2. On vercel.com → **Add New → Project** → import the repo → **Deploy**. No settings needed.
3. Canonical URLs, `sitemap.xml` and Open Graph links use the Vercel production domain
   automatically. With a custom domain, set the env var `NEXT_PUBLIC_SITE_URL=https://your-domain.com`.

---

## How the site is organised

```
src/config/clinic.ts       ← THE clinic data: name, colors, contact, hours, doctors,
                             treatments + prices, booking provider, feature flags
messages/fr.json, ar.json  ← all the copy (no text is hard-coded in components)
src/app/[locale]/…         ← pages (/fr/… and /ar/…)
src/components/            ← layout, sections, booking, location, ui
src/lib/                   ← whatsapp.ts (wa.me links + message + validation),
                             hours.ts (open/closed in the clinic's time zone),
                             seo.ts (metadata, hreflang, JSON-LD), booking.ts, nav.ts
src/app/api/appointment    ← stub used when booking.provider = "form"
```

Colors in `clinic.theme` are injected as CSS variables on `<html>`; Tailwind derives every shade
from them (`src/app/globals.css`), so a rebrand needs no CSS edits. The favicon is generated from
the same colors.

### Motion (GSAP)
All animation lives in `src/components/motion/Motion.tsx`; pages only carry data attributes
(`data-intro`, `data-split`, `data-reveal`, `data-stagger`, `data-clip`, `data-parallax`,
`data-count`, `data-hscroll`, `data-marquee`, `data-expand`, `data-magnetic`; the list is documented
at the top of that file). Preloader on every page load, page-transition curtain, smooth scroll on desktop (mouse/trackpad
only), pinned horizontal treatments on the home page (desktop), line-by-line heading reveals
(lines only, never letters, so Arabic stays joined). It runs for every visitor, including those
with the OS *reduce motion* setting on (a deliberate choice).

### Booking providers (switch live in `clinic.ts`)

| `booking.provider` | What every "Prendre rendez-vous" button does |
|---|---|
| `"whatsapp"` (default) | Opens `/rendez-vous`: form → summary → WhatsApp opens with a pre-filled message in the visitor's language. Nothing is stored. |
| `"doctolib"` | Every booking button opens `doctolibUrl` in a new tab (French agency version). |
| `"form"` | The form POSTs to `/api/appointment`, which only logs a non-identifying summary. Plug an e-mail service there for a real clinic. |

To demo the WhatsApp flow live, put **your own number** in `contact.whatsapp` (digits only, e.g. `33612345678`).

### Feature flags

| Flag | Effect when `false` |
|---|---|
| `showPrices` | Hides `/tarifs` (404), its nav/footer/sitemap links, every price on treatment pages and the FAQ answer that quotes a price. Use for France (medical advertising rules). |
| `diasporaPage` | Hides `/patients-etranger` and the home-page diaspora block. |
| `beforeAfter` | Hides `/avant-apres` and the home-page sliders. |
| `demoNotice` | Hides the "Site de démonstration" footer notice. **Keep it on for any demo.** |

---

## Rebrand for a new clinic in 1 hour

**1. Identity (5 min)** in `src/config/clinic.ts`
- `name` and `shortName` (FR + AR).
- `theme.primary` / `theme.accent`: pick a dark primary (white text must stay readable, aim for
  4.5:1 contrast) and a light accent. `theme.font`: `"manrope"` or `"inter"`.
- `demo`: your name and portfolio URL, or set `features.demoNotice: false` for a real client.

**2. Contact & hours (5 min)**
- `contact.phone` (E.164, `+213…`), `phoneDisplay`, `whatsapp` (digits only), `email`.
- `contact.address`, `geo` (lat/lng), `mapEmbedUrl` (Google Maps → Share → Embed → copy the `src`), `mapLinkUrl`.
- `hours`: one rule per opening slot, days `0 = Sunday … 6 = Saturday`, e.g.
  `{ days: [0,1,2,3,4], open: "08:30", close: "12:30" }, { days: [0,1,2,3,4], open: "14:00", close: "18:00" }`.
  `timeZone` drives the "Ouvert maintenant / Fermé" badge.

**3. Booking (2 min)**: `booking.provider` and, if needed, `doctolibUrl`.

**4. Team (10 min)**
- `doctors[]`: `id`, `name` (FR/AR), `image`, `languages` (`fr`, `ar`, `en`, `kab`), `specialty` (English, for structured data).
- In both message files, `team.doctors.<id>`: `role`, `bio`, `imageAlt`.

**5. Treatments & prices (15 min)**
- `treatments[]`: `slug` (becomes the URL `/soins/<slug>`), `icon`
  (`anchor`, `scan-face`, `gem`, `sparkles`, `shield-check`, `baby`; add more in
  `components/ui/TreatmentIcon.tsx`), `image`, `price.from/to` (in DZD, or switch the currency label).
- In both message files, `treatments.items.<slug>`: name, short line, intro, who it's for, steps,
  visits, duration, price unit, FAQ, alt text, meta description.
  The keys must match the slugs exactly.
- `consultationPrice`.

**6. Images (10 min)**
- `images.hero / interior / room / diaspora`, the doctors' and treatments' `image` fields, and
  `beforeAfter[]`. Any `https://images.unsplash.com/...` URL works out of the box.
- To use the clinic's own photos, put them in `public/images/` and use `/images/photo.jpg`.
  For another image host, add it to `images.remotePatterns` in `next.config.ts`.
- Before/after: the "before" side is a CSS simulation of the same photo. With real cases,
  use only photos with written patient consent, and keep the disclaimer.

**7. Copy (15 min)**: search and replace the clinic name, neighbourhood ("Hydra") and doctors'
names in `messages/fr.json` and `messages/ar.json`: hero, trust bar figures, testimonials, FAQ
(the item with `"price": true` is hidden when prices are off), diaspora page, legal notice.

**8. Check (5 min)**: `npm run build`, then click through `/fr` and `/ar` on a phone-sized window.

### Adapting to another specialty
`specialty` switches the structured-data type (`Dentist` or `MedicalClinic`). Treatments, icons and
copy are data, so an aesthetic or physio clinic needs no new components: replace the
`treatments` entries and their copy.

---

## Honesty & privacy rules built in
- Footer notice: *Site de démonstration — clinique fictive*. Address, phone and figures are obviously fictional.
- Reviews are labelled *Exemples d'avis*; before/after images are labelled as simulations from stock photos.
- No medical promises ("painless", "guaranteed"): copy says what is realistic.
- No cookies, no trackers. Google Maps only loads after a click on "Afficher la carte".
- No patient data is stored. The API stub logs no name, phone or message.

## Quality checks done
- Lighthouse mobile (local production build): Accessibility, Best Practices and SEO at 100 and
  Performance 91–99 on home, a treatment page and `/rendez-vous`, in both FR and AR. CLS is 0.
  Simulated LCP is 2.2–3.5 s; most of it is the Next.js/React runtime (~116 KB compressed JS).
- Every sitemap page (34) crawled: no broken internal links, one `h1` per page, no placeholder text.
