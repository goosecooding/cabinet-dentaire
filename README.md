# Cabinet Dentaire El Nour — demo clinic website

A premium, bilingual (French / Arabic) website for **Cabinet Dentaire El Nour**, a **fictional**
dental clinic in Hydra, Algiers. It is not a real clinic: it is a **sales demo** built to show what
a modern clinic website can be, and to sell that website to real clinics and agencies.

**Stack:** Next.js 16 (App Router, static generation) · TypeScript · Tailwind CSS 4 ·
next-intl · lucide-react · GSAP (ScrollTrigger, ScrollSmoother, SplitText). No UI kit, no tracking.

---

## What this project is

### Who it is for
- **Private clinic owners in Algeria** (dentists, aesthetic clinics, physios). They see it on their
  phone, often in a 30-second look, and should think *"I want this for my clinic."*
- **French-speaking web and marketing agencies** (France, Belgium, Switzerland, Quebec) that build
  clinic sites. They judge the design, speed, code quality and how fast it can be rebranded, and should
  think *"This developer can deliver clinic sites under our brand."*

### The problems it solves for a clinic
- **Endless repeated WhatsApp questions** → clear treatment pages, indicative prices and a full FAQ.
- **Chaotic phone bookings** → an appointment form that sends a clean, pre-filled WhatsApp message.
- **Patients who can't find the clinic** → contact page, click-to-load map, live *"Ouvert maintenant / Fermé"* badge.
- **Diaspora patients who can't book from abroad** → a dedicated page and an "I live abroad" mode
  in the form (country, arrival and departure dates).
- **Phone-first visitors** → a sticky bottom bar on phones: **Appeler · WhatsApp · Rendez-vous**.

### What's inside
| Page | URL (`/fr/…` and `/ar/…`) |
|---|---|
| Home (hero, trust figures, treatments, why us, team, diaspora, before/after, reviews, FAQ, location, call to action) | `/` |
| Treatments overview + 6 detail pages (implants, orthodontics, veneers, whitening, fillings, children) | `/soins`, `/soins/[slug]` |
| Team | `/equipe` |
| Patients living abroad | `/patients-etranger` |
| Before / after gallery (drag-to-compare sliders) | `/avant-apres` |
| Indicative prices (can be switched off) | `/tarifs` |
| FAQ | `/faq` |
| Appointment request | `/rendez-vous` |
| Contact, map and hours | `/contact` |
| Legal notice, privacy policy | `/mentions-legales`, `/confidentialite` |

- **Bilingual:** French (default, `/` redirects to `/fr`) and Arabic with a full right-to-left layout.
  All copy lives in `messages/fr.json` and `messages/ar.json`.
- **One config file** (`src/config/clinic.ts`) drives the name, colors, contact details, hours, doctors,
  treatments, prices, booking mode and feature flags, so the site can be **rebranded for another
  clinic in about an hour** (guide below).
- **Three booking modes**, switchable live in front of a client: WhatsApp (Algeria), Doctolib (France)
  or a form posting to an API route.
- **SEO ready:** unique titles and descriptions per page and language, hreflang, sitemap, robots,
  Open Graph, and structured data (`Dentist` / `MedicalClinic`, `Physician`, `FAQPage`).
- **Accessible and fast:** labelled form fields, announced errors, keyboard navigation, every page
  statically pre-rendered.

### The animation experience
The site is built to feel like an award-style website, not a template:
- a **preloader** on every page load (counter, logo and name, then a five-column curtain lift);
- **page transitions** between pages: the page sinks and dims as the curtain rises, a spinning sun
  holds while the next page loads, then the new page rises into place;
- **smooth scrolling** on desktop, an auto-hiding header and a scroll progress bar;
- headings that **rise line by line**, subtitles that **light up word by word**, figures that
  **count up**, images that **wipe in** or drift in **parallax**;
- a **pinned horizontal treatments rail** (desktop), a **giant scrolling marquee** that reacts to scroll
  speed, sections that **expand to full width**;
- **desktop details:** magnetic buttons, 3D card tilt, a cursor follower and a hero that shifts with the mouse;
- the before/after slider **demonstrates itself** once, then hands over to the visitor.

---

## Run it

```bash
npm install
npm run dev        # http://localhost:3000  ("/" redirects to /fr)
npm run build      # production build (every page is pre-rendered)
npm start
npm test           # opening hours, WhatsApp message, form validation and count-up tests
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
All animation lives in `src/components/motion/Motion.tsx`; pages stay server components and only carry
data attributes (`data-intro`, `data-split`, `data-words`, `data-reveal`, `data-stagger`, `data-clip`,
`data-parallax`, `data-count`, `data-hscroll`, `data-marquee`, `data-expand`, `data-magnetic`,
`data-tilt`, `data-depth`, `data-pop-group`; each one is documented at the top of that file).

- Text is split by **lines or words, never letters**, so Arabic letters stay joined.
- Internal link clicks are intercepted for the page transition: the curtain covers the page, every
  GSAP DOM change is undone underneath it, then Next.js navigates. A language switch does a full
  reload with its own preloader.
- Smooth scroll, the cursor, tilt and magnetic buttons run only with a mouse or trackpad; phones keep
  native scrolling. The pinned rail runs from 1024 px wide.
- The animations run for every visitor, including those with the OS *reduce motion* setting on
  (a deliberate choice).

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
- Lighthouse mobile (local production build, with the GSAP animations): Performance 93–97 and
  Accessibility, Best Practices and SEO at 100 on home, a treatment page and `/rendez-vous`. CLS is 0,
  simulated LCP 2.6–3.2 s. Lighthouse runs a headless browser, so these scores may not include the
  preloader time a first-time visitor sees.
- Every sitemap page (34) crawled before the animation work: no broken internal links, one `h1` per
  page, no placeholder text.
