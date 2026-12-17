# Build Prompt: Demo Dental Clinic Website (Portfolio & Sales Demo)


---

## 1. Context: why this website exists

You are building a **demo website for a fictional dental clinic in Algiers, Algeria**. It is not for a real client. It is a **sales tool** for a freelance full stack web developer who sells clinic websites to two audiences:

1. **Private clinic owners in Algeria** (dentists, aesthetic clinics, physios). They will look at it **on their phone**, during a short in-person visit or via a WhatsApp link. In 30 seconds they must think: *"I want this for my clinic."*
2. **French-speaking marketing/web agencies** (France, Belgium, Switzerland, Quebec) that build websites for clinics. They will judge it as professionals: design quality, speed, code quality, how easy it is to rebrand. They must think: *"This developer can deliver clinic sites under our brand."*

Every decision should serve those two reactions. The site must look and feel like a **real, premium clinic website**. It must not look like a template or a portfolio piece.

### What the site must prove
- It solves real clinic problems: endless repeated WhatsApp questions, chaotic phone bookings, no-shows, patients who can't find the clinic, and diaspora patients who can't book from abroad.
- It is **fast** (Lighthouse mobile score 90+ on every page).
- It is **bilingual French / Arabic**, with a correct right-to-left (RTL) layout in Arabic.
- It is **reusable**: the whole site is driven by one config file, so it can be rebranded for a new clinic in about an hour. This is the key selling point for agencies.

### Honesty rules (important)
- The clinic is fictional. Show a small, tasteful, always-visible notice in the footer: *"Site de démonstration — clinique fictive. Conçu par [YOUR NAME]"*, linking to `[wafik.vercel.app]`. Nobody may mistake it for a real clinic or try to book real medical care.
- Testimonials and reviews are examples. Label them discreetly as *"Exemples d'avis"*. Never present them as real patient reviews.
- Before/after images must be illustrative stock or clearly marked demo images. Never use real patient photos.
- Never write medical claims that promise results ("100% painless", "guaranteed results").

---

## 2. The fictional clinic

| Field | Value |
|---|---|
| Name | **Cabinet Dentaire El Nour** (Arabic: **عيادة النور لطب الأسنان**) |
| City | Hydra, Alger |
| Address | `[Fictional street], Hydra, Alger` (use an obviously fictional address) |
| Phone / WhatsApp | `+213 5XX XX XX XX` (placeholder format, not a real number) |
| Email | `contact@cabinet-elnour.demo` |
| Hours | Saturday–Thursday 09:00–18:00, closed Friday |
| Doctors | 3 fictional dentists: a general dentist (clinic founder), an orthodontist, an implantologist. Give each a name, photo (stock), specialty, short bio, languages spoken. |
| Positioning | Modern, gentle, transparent care; welcomes patients living abroad |

---

## 3. Tech stack

- **Next.js** (App Router, latest stable) + **TypeScript**
- **Tailwind CSS** for styling
- **next-intl** (or equivalent) for i18n with routes `/fr` and `/ar` (French is the default; `/` redirects to `/fr`)
- Static generation for every page (no server needed for content)
- `next/image` for all images, **WebP/AVIF**, correct sizes, lazy loading
- No heavy UI libraries, no animation libraries over ~10 KB. Use CSS transitions only.
- Deploy target: **Vercel** (free tier)
- Lint + format: ESLint + Prettier

### Config-driven architecture (the core requirement)
All clinic-specific data lives in **one place**: `src/config/clinic.ts` (plus translation files). Changing that file must rebrand the entire site:

```ts
export const clinic = {
  name: { fr: "Cabinet Dentaire El Nour", ar: "عيادة النور لطب الأسنان" },
  specialty: "dental",              // dental | aesthetic | physio (future)
  theme: { primary: "#0F5E63", accent: "#E8D9C4", font: "manrope" },
  contact: { phone: "+2135XXXXXXXX", whatsapp: "2135XXXXXXXX", email: "...", address: {...}, mapEmbedUrl: "..." },
  hours: [...],
  booking: { provider: "whatsapp" }, // whatsapp | doctolib | form
  doctolibUrl: null,                 // used when provider === "doctolib"
  features: {
    showPrices: true,                // false for France (medical advertising rules)
    diasporaPage: true,
    beforeAfter: true,
    demoNotice: true,
  },
  doctors: [...],
  treatments: [...],                 // slug, icon, duration, price range, content keys
  testimonials: [...],
  faq: [...],
  socials: { instagram: "...", facebook: "..." },
};
```

Theme colors from the config must feed Tailwind through CSS variables, so a rebrand needs no CSS edits.

---

## 4. Pages and sitemap

All pages exist in both `/fr/...` and `/ar/...`.

```
/                       Home
/soins                  Treatments overview
/soins/[slug]           Treatment detail (6 treatments)
/equipe                 Our team
/patients-etranger      Patients living abroad (diaspora page)
/avant-apres            Before / after gallery
/tarifs                 Indicative prices (hidden if features.showPrices = false)
/faq                    FAQ
/rendez-vous            Appointment request
/contact                Contact, map, hours
/mentions-legales       Legal notice
/confidentialite        Privacy policy
```

### Treatments (6 detail pages)
1. **Implants dentaires**
2. **Orthodontie & aligneurs invisibles**
3. **Facettes dentaires**
4. **Blanchiment**
5. **Soins conservateurs** (caries, dévitalisation)
6. **Dentisterie pédiatrique**

Each treatment page has: hero with a short benefit-focused intro → who it's for → how it works (3–5 steps) → number of visits and duration → indicative price range (if enabled) → FAQ (3–4 questions) → booking call to action pre-selected for this treatment.

---

## 5. Home page: section by section (in this order)

1. **Header:** logo, nav, language switcher (FR / ع), "Prendre rendez-vous" button. On mobile: hamburger menu.
2. **Hero:** headline about calm, modern dental care in Algiers. Subheadline. Two CTAs: **"Prendre rendez-vous"** (primary) and **"Appeler"** (secondary). A real-looking clinic photo.
3. **Trust bar:** years of experience, number of patients treated, Google rating (all clearly fictional demo values), languages spoken.
4. **Treatments grid:** 6 cards with icon, name and one-line benefit, each linking to its detail page.
5. **Why choose us:** 4 points (gentle care, modern equipment, transparent pricing, fast appointments).
6. **Team preview:** the 3 doctors with photo, name and specialty, plus a link to `/equipe`.
7. **Diaspora block:** *"Vous vivez à l'étranger ?"* Book your care before you arrive, with a link to `/patients-etranger`.
8. **Before/after slider:** 2–3 interactive comparisons (drag handle), marked as demo images.
9. **Testimonials:** 3 example reviews, labeled as examples.
10. **FAQ preview:** the 4 most-asked questions (price, payment, pain, emergency), plus a link to the full FAQ.
11. **Location & hours:** map embed, address, opening hours with a live **"Ouvert maintenant / Fermé"** indicator based on Algiers time.
12. **Final CTA band:** "Prenez rendez-vous en 1 minute", plus booking button and WhatsApp button.
13. **Footer:** contact, hours, quick links, socials, legal links, **demo notice**.

### Mobile sticky action bar (critical)
On mobile, keep a fixed bottom bar visible on every page with 3 buttons: **📞 Appeler · 💬 WhatsApp · 📅 Rendez-vous**. This is the single feature clinic owners will notice most.

---

## 6. Appointment request flow (`/rendez-vous`)

No backend and no stored patient data. The form builds a **pre-filled WhatsApp message** and opens `https://wa.me/<number>?text=...`.

**Form fields:**
- Full name
- Phone number (with country code selector, defaulting to +213 and including +33 for France)
- Treatment (select; pre-filled when coming from a treatment page)
- Preferred date + time slot (morning / afternoon)
- Checkbox: **"Je vis à l'étranger"**. When checked, also show: country, arrival date, departure date.
- Optional message

**Behavior:**
- Validate on the client side, with clear error messages in the current language.
- Clicking submit shows a summary and then opens WhatsApp with a clean, formatted message in the current language, e.g.:
  `Bonjour, je souhaite un rendez-vous. Nom: ... Soin: Implants. Date souhaitée: ... (matin). Je vis en France, présent du 10/07 au 05/08.`
- A note under the form says: *"Le cabinet vous confirmera le rendez-vous sur WhatsApp."*

**Booking provider switch** (from config):
- `whatsapp` → the flow above (Algeria default)
- `doctolib` → every booking CTA opens `doctolibUrl` (the French agency version)
- `form` → posts to an API route stub (`/api/appointment`) that only logs the request (placeholder for a future email integration)

Build all three so the demo can be switched live in front of an agency.

---

## 7. Diaspora page (`/patients-etranger`)

This is the unique selling point for Algerian clinics. Many Algerians living in France and elsewhere get dental care during their summer visit, and they search and book from abroad.

Sections:
1. Hero: *"Vous vivez à l'étranger ? Préparez vos soins avant votre arrivée."*
2. **How it works (4 steps):** send photos or an X-ray via WhatsApp → receive a treatment plan and estimate → book dates that fit your stay → get treated during your visit.
3. **Plan around your stay:** explain honestly which treatments fit in one stay (whitening, fillings, veneers) and which need several visits or months (implants, orthodontics).
4. Practical info: languages spoken, payment methods (placeholder), getting to the clinic, documents to bring.
5. Diaspora FAQ (5 questions).
6. CTA: the booking form with "Je vis à l'étranger" pre-checked.

---

## 8. Content and copywriting

- **Write real, professional copy.** No lorem ipsum anywhere: placeholder text kills a sales demo.
- French: warm, clear, reassuring, professional. Arabic: Modern Standard Arabic, natural (not machine-literal).
- Keep all copy in translation files (`messages/fr.json`, `messages/ar.json`), never hard-coded in components.
- Address the patient's real worries: pain, price, time, trust.
- Indicative prices in DZD shown as ranges ("à partir de ..."), with a note that the final price comes after consultation.

---

## 9. Design direction

- **Feeling:** calm, clean, trustworthy, warm. Premium but not cold. Think of a modern private clinic, not a hospital.
- **Colors:** deep teal primary (`#0F5E63`), warm sand accent (`#E8D9C4`), off-white background, dark slate text. All defined as CSS variables from the config.
- **Typography:** Latin text in **Manrope** or **Inter**; Arabic text in **IBM Plex Sans Arabic** or **Noto Kufi Arabic**. Load via `next/font`.
- **Layout:** generous white space, large readable text (16–18px body on mobile), rounded corners, soft shadows.
- **Images:** high-quality royalty-free photos (clinic interiors, smiling people, dentists at work) from Unsplash/Pexels, optimized. Keep the style consistent.
- **Icons:** one consistent line icon set (e.g. Lucide).
- **Mobile first:** design for a 375px screen first, then scale up.

### RTL (Arabic) requirements
- `<html dir="rtl" lang="ar">` on Arabic routes.
- Use Tailwind logical properties (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`) everywhere, so the layout mirrors automatically.
- Mirror directional icons (arrows), but not logos, photos or phone numbers.
- Phone numbers and dates stay LTR inside RTL text.

---

## 10. SEO, performance, accessibility

**SEO**
- A unique `title` and `description` per page and per language.
- `hreflang` alternates between `/fr` and `/ar`.
- JSON-LD structured data: `Dentist` / `MedicalClinic` (name, address, hours, phone, geo), `Physician` for each doctor, `FAQPage` on FAQ sections.
- `sitemap.xml`, `robots.txt`, Open Graph images per page.
- Semantic HTML: one `h1` per page and a logical heading order.

**Performance (must pass)**
- Lighthouse mobile **≥ 90** for Performance, Accessibility, Best Practices and SEO on Home, a treatment page and `/rendez-vous`.
- LCP < 2.5s, CLS < 0.1.
- No layout shift from fonts or images.

**Accessibility**
- WCAG AA color contrast.
- Every form field has a label; errors are announced.
- Full keyboard navigation, visible focus states.
- Images have meaningful `alt` text in both languages.

**Privacy**
- No tracking cookies and no third-party trackers. If analytics are added later, use a cookieless tool (e.g. Plausible).
- The map is loaded only after a click ("Afficher la carte") to avoid loading Google scripts on page load.
- Privacy page explains that no form data is stored; requests go directly via WhatsApp.

---

## 11. Project structure

```
src/
  app/
    [locale]/
      layout.tsx
      page.tsx                 # Home
      soins/page.tsx
      soins/[slug]/page.tsx
      equipe/page.tsx
      patients-etranger/page.tsx
      avant-apres/page.tsx
      tarifs/page.tsx
      faq/page.tsx
      rendez-vous/page.tsx
      contact/page.tsx
      mentions-legales/page.tsx
      confidentialite/page.tsx
    api/appointment/route.ts   # stub for booking.provider = "form"
    sitemap.ts
    robots.ts
  components/
    layout/      Header, Footer, MobileActionBar, LanguageSwitcher, DemoNotice
    sections/    Hero, TrustBar, TreatmentsGrid, WhyUs, TeamPreview,
                 DiasporaBlock, BeforeAfter, Testimonials, FaqPreview,
                 LocationHours, CtaBand
    ui/          Button, Card, Accordion, Input, Select, Badge
    booking/     AppointmentForm, BookingButton (respects booking.provider)
  config/
    clinic.ts                  # THE single source of clinic data
  lib/
    whatsapp.ts                # builds wa.me links + message text
    hours.ts                   # open/closed logic in Africa/Algiers time
    seo.ts                     # metadata + JSON-LD helpers
messages/
  fr.json
  ar.json
public/images/
README.md                      # includes "How to rebrand for a new clinic in 1 hour"
```

---

## 12. Build order

1. **Setup:** Next.js + TypeScript + Tailwind + i18n routing + fonts + theme variables from the config.
2. **Config + layout:** `clinic.ts`, Header, Footer, MobileActionBar, LanguageSwitcher, DemoNotice, RTL working.
3. **Home page:** all 13 sections with real FR copy.
4. **Booking flow:** form, WhatsApp link builder, all 3 provider modes.
5. **Treatment pages:** overview plus the 6 detail pages.
6. **Remaining pages:** team, diaspora, before/after, prices, FAQ, contact, legal.
7. **Arabic:** translate all copy and check every page in RTL.
8. **SEO + performance pass:** metadata, JSON-LD, sitemap, Lighthouse fixes.
9. **README:** setup, deploy, and a step-by-step rebrand guide.
10. **Deploy to Vercel** and test on a real phone.

---

## 13. Acceptance checklist (done = all checked)

- [ ] Every page works in `/fr` and `/ar`; Arabic is fully RTL with no broken layouts
- [ ] Mobile sticky bar (Appeler / WhatsApp / Rendez-vous) on every page
- [ ] Booking form opens WhatsApp with a correct pre-filled message in both languages
- [ ] Diaspora fields appear only when "Je vis à l'étranger" is checked
- [ ] Switching `booking.provider` to `doctolib` changes every booking button
- [ ] `features.showPrices = false` hides the prices page, the nav link and every price
- [ ] Changing the colors/name in `clinic.ts` rebrands the whole site with no other edits
- [ ] "Open now / Closed" works in Algiers time
- [ ] Lighthouse mobile ≥ 90 in all 4 categories on the 3 key pages
- [ ] No lorem ipsum, no console errors, no broken links
- [ ] Demo notice visible in the footer; testimonials labeled as examples
- [ ] README explains how to rebrand for a new clinic
- [ ] Looks excellent on a 375px phone screen

---

## Out of scope (do not build)
- No real booking database, CMS or admin panel
- No storage of patient or health data
- No user accounts or payments
- No real patient photos or real reviews
