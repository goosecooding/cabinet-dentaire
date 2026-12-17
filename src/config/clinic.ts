/**
 * THE single source of clinic data.
 * Rebranding = edit this file + the copy in messages/fr.json and messages/ar.json.
 * See README.md → "Rebrand for a new clinic in 1 hour".
 */

export type BookingProvider = "whatsapp" | "doctolib" | "form";
export type TreatmentIcon =
  "anchor" | "scan-face" | "gem" | "sparkles" | "shield-check" | "baby";

const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

export const clinic = {
  name: { fr: "Cabinet Dentaire El Nour", ar: "عيادة النور لطب الأسنان" },
  shortName: { fr: "El Nour", ar: "النور" },
  specialty: "dental" as "dental" | "aesthetic" | "physio",
  /** Public URL of the deployed site (canonical links, sitemap, Open Graph). */
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),

  /** Colors feed Tailwind through CSS variables (see app/globals.css). */
  theme: {
    primary: "#0F5E63",
    accent: "#E8D9C4",
    font: "manrope" as "manrope" | "inter",
  },

  contact: {
    /** E.164 format, used for tel: links. Put a real number here to demo live calls. */
    phone: "+2135XXXXXXXX",
    phoneDisplay: "+213 5XX XX XX XX",
    /** Digits only, no "+", used for wa.me links. Put your own number to demo the WhatsApp flow. */
    whatsapp: "2135XXXXXXXX",
    email: "contact@cabinet-elnour.demo",
    address: {
      street: {
        fr: "12, rue des Oliviers (adresse fictive)",
        ar: "12، شارع الزيتون (عنوان وهمي)",
      },
      city: { fr: "Hydra, Alger", ar: "حيدرة، الجزائر العاصمة" },
      postalCode: "16035",
      country: "DZ",
    },
    geo: { lat: 36.7406, lng: 3.0336 },
    mapEmbedUrl: "https://www.google.com/maps?q=Hydra,+Alger&z=15&output=embed",
    mapLinkUrl: "https://www.google.com/maps/search/?api=1&query=Hydra+Alger",
  },

  /** Days: 0 = Sunday … 6 = Saturday. Times are local to `timeZone`. */
  timeZone: "Africa/Algiers",
  hours: [{ days: [6, 0, 1, 2, 3, 4], open: "09:00", close: "18:00" }],

  booking: { provider: "whatsapp" as BookingProvider },
  /** Used when booking.provider === "doctolib". */
  doctolibUrl: "https://www.doctolib.fr/" as string | null,

  features: {
    showPrices: true, // false for France (medical advertising rules)
    diasporaPage: true,
    beforeAfter: true,
    demoNotice: true,
  },

  /** Shown in the footer demo notice. */
  demo: { author: "Wafik", url: "https://wafik.vercel.app" },

  images: {
    hero: unsplash("photo-1629909613654-28e377c37b09"),
    interior: unsplash("photo-1445527815219-ecbfec67492e"),
    room: unsplash("photo-1598256989800-fe5f95da9787"),
    diaspora: unsplash("photo-1588776814546-1ffcf47267a5"),
  },

  /** Copy (role, bio, alt text) lives in messages → team.doctors.<id>. */
  doctors: [
    {
      id: "benali",
      name: { fr: "Dr Amina Benali", ar: "د. أمينة بن علي" },
      image: unsplash("photo-1559839734-2b71ea197ec2"),
      languages: ["fr", "ar", "en"],
      specialty: "General dentistry",
    },
    {
      id: "haddad",
      name: { fr: "Dr Sarah Haddad", ar: "د. سارة حداد" },
      image: unsplash("photo-1594824476967-48c8b964273f"),
      languages: ["fr", "ar", "kab"],
      specialty: "Orthodontics",
    },
    {
      id: "mansouri",
      name: { fr: "Dr Karim Mansouri", ar: "د. كريم منصوري" },
      image: unsplash("photo-1612349317150-e413f6a5b16d"),
      languages: ["fr", "ar", "en"],
      specialty: "Implantology",
    },
  ],

  /** Copy lives in messages → treatments.items.<slug>. Prices in DZD. */
  treatments: [
    {
      slug: "implants-dentaires",
      icon: "anchor",
      image: unsplash("photo-1593022356769-11f762e25ed9"),
      price: { from: 120000, to: 180000 },
    },
    {
      slug: "orthodontie-aligneurs",
      icon: "scan-face",
      image: unsplash("photo-1609840114035-3c981b782dfe"),
      price: { from: 150000, to: 450000 },
    },
    {
      slug: "facettes-dentaires",
      icon: "gem",
      image: unsplash("photo-1606811971618-4486d14f3f99"),
      price: { from: 30000, to: 60000 },
    },
    {
      slug: "blanchiment",
      icon: "sparkles",
      image: unsplash("photo-1468493858157-0da44aaf1d13"),
      price: { from: 25000, to: 45000 },
    },
    {
      slug: "soins-conservateurs",
      icon: "shield-check",
      image: unsplash("photo-1588776814546-daab30f310ce"),
      price: { from: 3000, to: 15000 },
    },
    {
      slug: "dentisterie-pediatrique",
      icon: "baby",
      image: unsplash("photo-1607613009820-a29f7bb81c04"),
      price: { from: 2000, to: 8000 },
    },
  ] satisfies {
    slug: string;
    icon: TreatmentIcon;
    image: string;
    price: { from: number; to: number };
  }[],

  consultationPrice: 2000,

  /** Illustrative before/after: the "before" is a CSS simulation of the same stock photo. */
  beforeAfter: [
    { id: "whitening", image: unsplash("photo-1494790108377-be9c29b29330") },
    { id: "veneers", image: unsplash("photo-1508214751196-bcfd4ca60f91") },
    { id: "aligners", image: unsplash("photo-1500648767791-00dcc994a43e") },
  ],

  /** Number of example reviews in messages → testimonials.items. */
  testimonialRating: 5,

  socials: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
  },
};

export type Treatment = (typeof clinic.treatments)[number];
