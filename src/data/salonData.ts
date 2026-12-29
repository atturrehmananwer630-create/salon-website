export type ServiceCategoryId =
  | 'all'
  | 'hair'
  | 'bridal'
  | 'skin'
  | 'spa';

export interface SalonService {
  id: string;
  category: Exclude<ServiceCategoryId, 'all'>;
  name: string;
  description: string;
  duration: string;
  durationMinutes: number;
  pricePkr: number;
  note?: string;
}

export interface ServiceCollection {
  id: Exclude<ServiceCategoryId, 'all'>;
  index: string;
  title: string;
  subtitle: string;
  startingPricePkr: number;
  serviceCount: number;
  imageUrl: string;
  imageAlt: string;
}

export interface SignaturePackage {
  id: string;
  index: string;
  name: string;
  audience: string;
  duration: string;
  pricePkr: number;
  includes: string[];
}

export const STUDIO_CONTACT = {
  brandName: 'Maison Anwar',
  tagline: 'Designer Hair, Bridal Couture & Skin Atelier',
  phoneDisplay: '03006744143',
  phoneHref: 'tel:03006744143',
  whatsappHref: 'https://wa.me/923006744143',
  email: 'atturrehmananwar630@gmail.com',
  emailHref: 'mailto:atturrehmananwar630@gmail.com',
  domain: 'beauifulsalon.com',
  domainHref: 'https://beauifulsalon.com',
  hours: 'Mon – Sun · 11:00 AM – 9:30 PM',
  fridayBreak: 'Private Bridal Bookings by Appointment',
  serviceArea: 'Flagship Studio & On-Location Bridal Concierge',
} as const;

export const HERO_MEDIA = {
  imageUrl: '/src/assets/images/hero_salon_interior_1798517258610.jpg',
  imageAlt: 'Maison Anwar luxury salon interior with travertine stone walls, arched brass mirrors, and ivory boucle styling chairs',
};

export const CATEGORY_TABS: Array<{ id: ServiceCategoryId; label: string }> = [
  { id: 'all', label: 'All Services' },
  { id: 'hair', label: 'Hair Couture' },
  { id: 'bridal', label: 'Bridal & Makeup' },
  { id: 'skin', label: 'Skin & Facials' },
  { id: 'spa', label: 'Nails & Spa' },
];

export const SERVICE_COLLECTIONS: ServiceCollection[] = [
  {
    id: 'hair',
    index: '01',
    title: 'Hair Couture',
    subtitle: 'Architectural cuts, dimensional balayage, keratin smoothing, and gloss finishes tailored to texture.',
    startingPricePkr: 2500,
    serviceCount: 7,
    imageUrl: '/src/assets/images/signature_hair_couture_1798517258800.jpg',
    imageAlt: 'Brushed brass hair shears, wooden paddle brush, and matte black styling dryer on travertine stone',
  },
  {
    id: 'bridal',
    index: '02',
    title: 'Bridal & Makeup',
    subtitle: 'Timeless glass-skin bridal artistry for Barat, Walima, Nikkah, and editorial evening occasions.',
    startingPricePkr: 8500,
    serviceCount: 6,
    imageUrl: '/src/assets/images/signature_bridal_glam_1798517258629.jpg',
    imageAlt: 'South Asian bride portrait featuring soft champagne gold eye makeup, radiant skin, and sleek low chignon',
  },
  {
    id: 'skin',
    index: '03',
    title: 'Skin & Facials',
    subtitle: 'Restorative botanical rituals, hydra-infusion treatments, and luminosity facials for bridal prep.',
    startingPricePkr: 4500,
    serviceCount: 5,
    imageUrl: '/src/assets/images/signature_skin_ritual_1798517259904.jpg',
    imageAlt: 'Amber glass facial serums, sculpted jade and quartz gua sha stones, and rolled cotton towels on marble',
  },
  {
    id: 'spa',
    index: '04',
    title: 'Nails & Spa',
    subtitle: 'Quiet hand, foot, and scalp therapies crafted with warm botanical oils and neutral salon lacquers.',
    startingPricePkr: 1500,
    serviceCount: 5,
    imageUrl: '/src/assets/images/signature_manicure_spa_1798517259064.jpg',
    imageAlt: 'Minimalist ceramic soaking bowl with jasmine petals, nude nail polish bottles, and gold cuticle tools',
  },
];

export const SALON_SERVICES: SalonService[] = [
  // Hair Couture
  {
    id: 'hair-signature-cut',
    category: 'hair',
    name: 'Director Precision Haircut',
    description: 'Bespoke consultation, clarifying cleanse, architectural dry/wet cut, and sleek blowout.',
    duration: '60 min',
    durationMinutes: 60,
    pricePkr: 3500,
    note: 'Senior Stylist',
  },
  {
    id: 'hair-velvet-blowdry',
    category: 'hair',
    name: 'Signature Velvet Blowdry',
    description: 'Volume-sculpted salon waves or glass-straight finish with thermal silk shield.',
    duration: '45 min',
    durationMinutes: 45,
    pricePkr: 2500,
  },
  {
    id: 'hair-global-color',
    category: 'hair',
    name: 'Luminous Global Hair Color',
    description: 'Ammonia-free rich pigment application with shine-sealing botanical gloss.',
    duration: '120 min',
    durationMinutes: 120,
    pricePkr: 9500,
  },
  {
    id: 'hair-balayage',
    category: 'hair',
    name: 'Couture Balayage & Toning',
    description: 'Hand-painted sunlit dimension, custom toner bath, and bond-building finish.',
    duration: '180 min',
    durationMinutes: 180,
    pricePkr: 18500,
    note: 'Signature',
  },
  {
    id: 'hair-keratin',
    category: 'hair',
    name: 'Brazilian Keratin Smoothing',
    description: 'Long-lasting frizz control and mirror shine treatment safe for colored hair.',
    duration: '150 min',
    durationMinutes: 150,
    pricePkr: 14000,
  },
  {
    id: 'hair-botox',
    category: 'hair',
    name: 'Deep Hair Botox Infusion',
    description: 'Intensive peptide and collagen repair mask that restores bounce and softness.',
    duration: '90 min',
    durationMinutes: 90,
    pricePkr: 11500,
  },
  {
    id: 'hair-bridal-updo',
    category: 'hair',
    name: 'Editorial Styling & Bridal Updo',
    description: 'Structured chignon, Hollywood waves, or dupatta pinning with long-wear hold.',
    duration: '60 min',
    durationMinutes: 60,
    pricePkr: 4500,
  },

  // Bridal & Makeup
  {
    id: 'bridal-barat',
    category: 'bridal',
    name: 'Signature Barat Bridal',
    description: 'Full couture skin prep, HD airbrush base, custom eye architecture, hairstyling, lashes, and draping.',
    duration: '180 min',
    durationMinutes: 180,
    pricePkr: 45000,
    note: 'Lead Artist',
  },
  {
    id: 'bridal-walima',
    category: 'bridal',
    name: 'Walima Soft-Glam Bridal',
    description: 'Luminous glass-skin finish, champagne tones, soft sculpted hair, and jewelry setting.',
    duration: '165 min',
    durationMinutes: 165,
    pricePkr: 40000,
    note: 'Lead Artist',
  },
  {
    id: 'bridal-nikkah',
    category: 'bridal',
    name: 'Nikkah & Engagement Look',
    description: 'Refined daylight elegance with feathered brows, rose-nude lip, hairstyling, and dupatta setting.',
    duration: '120 min',
    durationMinutes: 120,
    pricePkr: 24000,
  },
  {
    id: 'bridal-mehndi',
    category: 'bridal',
    name: 'Mehndi & Mayoon Radiance',
    description: 'Fresh dewy glow, waterproof eye detailing, and braided or floral wave hairstyling.',
    duration: '120 min',
    durationMinutes: 120,
    pricePkr: 22000,
  },
  {
    id: 'makeup-party',
    category: 'bridal',
    name: 'Designer Party Makeup',
    description: 'Full event makeup with luxury lashes, skin prep, and sleek blowdry or curls.',
    duration: '75 min',
    durationMinutes: 75,
    pricePkr: 10500,
  },
  {
    id: 'makeup-editorial',
    category: 'bridal',
    name: 'Soft Signature Glam (Makeup Only)',
    description: 'Natural satin base, softly contoured features, and custom lip blend.',
    duration: '60 min',
    durationMinutes: 60,
    pricePkr: 8500,
  },

  // Skin & Facials
  {
    id: 'skin-hydra',
    category: 'skin',
    name: 'Hydra Glow Infusion Facial',
    description: 'Deep vortex extraction, hyaluronic serum infusion, and calming cryo-globe finish.',
    duration: '75 min',
    durationMinutes: 75,
    pricePkr: 8500,
    note: 'Most Booked',
  },
  {
    id: 'skin-24k-gold',
    category: 'skin',
    name: '24K Gold Radiance Ritual',
    description: 'Illuminating gold leaf mask, lymphatic sculpting massage, and firming peptide ampoule.',
    duration: '90 min',
    durationMinutes: 90,
    pricePkr: 12500,
  },
  {
    id: 'skin-glass',
    category: 'skin',
    name: 'Oxygen Glass-Skin Facial',
    description: 'Oxygen dome misting, brightening botanical essence, and mirror-finish soothing veil.',
    duration: '75 min',
    durationMinutes: 75,
    pricePkr: 9500,
  },
  {
    id: 'skin-dermaplane',
    category: 'skin',
    name: 'Dermaplane Silk Renewal',
    description: 'Gentle surface exfoliation for velvety texture and seamless bridal makeup wear.',
    duration: '60 min',
    durationMinutes: 60,
    pricePkr: 6500,
  },
  {
    id: 'skin-botanical',
    category: 'skin',
    name: 'Calming Botanical Detox',
    description: 'Chamomile steam, mineral clay mask, and restorative rosehip gua sha massage.',
    duration: '60 min',
    durationMinutes: 60,
    pricePkr: 4500,
  },

  // Nails & Spa
  {
    id: 'spa-manicure',
    category: 'spa',
    name: 'Maison Luxury Manicure',
    description: 'Warm jasmine soak, precision cuticle care, almond oil massage, and neutral polish.',
    duration: '45 min',
    durationMinutes: 45,
    pricePkr: 2500,
  },
  {
    id: 'spa-gel-mani',
    category: 'spa',
    name: 'Gel Couture Manicure',
    description: 'Long-wear chip-resistant gel color with strengthening base coat and hydration oil.',
    duration: '60 min',
    durationMinutes: 60,
    pricePkr: 4200,
  },
  {
    id: 'spa-pedicure',
    category: 'spa',
    name: 'Atelier Spa Pedicure',
    description: 'Mineral sea-salt foot bath, gentle buffing, heated towel wrap, and reflexology finish.',
    duration: '60 min',
    durationMinutes: 60,
    pricePkr: 3500,
  },
  {
    id: 'spa-body-polish',
    category: 'spa',
    name: 'Full Body Silk Polish',
    description: 'Fine sugar and saffron botanical exfoliation followed by velvet shea body butter.',
    duration: '90 min',
    durationMinutes: 90,
    pricePkr: 11000,
  },
  {
    id: 'spa-brows',
    category: 'spa',
    name: 'Precision Brow Sculpt & Upper Lip',
    description: 'Architectural threading shaped to facial symmetry with cooling aloe soothe.',
    duration: '20 min',
    durationMinutes: 20,
    pricePkr: 1500,
  },
];

export const SIGNATURE_PACKAGES: SignaturePackage[] = [
  {
    id: 'pkg-bridal-trousseau',
    index: '01',
    name: 'The Complete Bridal Prep',
    audience: 'Ideal 3–5 days before the event',
    duration: '4.5 hours',
    pricePkr: 24500,
    includes: [
      '24K Gold Radiance Ritual',
      'Full Body Silk Polish',
      'Atelier Spa Pedicure',
      'Maison Luxury Manicure',
    ],
  },
  {
    id: 'pkg-signature-reset',
    index: '02',
    name: 'The Atelier Hair & Glow',
    audience: 'Seasonal studio refresh',
    duration: '3 hours',
    pricePkr: 13500,
    includes: [
      'Director Precision Haircut',
      'Signature Velvet Blowdry',
      'Hydra Glow Infusion Facial',
      'Precision Brow Sculpt',
    ],
  },
  {
    id: 'pkg-double-bridal',
    index: '03',
    name: 'Barat & Walima Duo',
    audience: 'Two signature bridal days',
    duration: '2 appointments',
    pricePkr: 78000,
    includes: [
      'Signature Barat Bridal Look',
      'Walima Soft-Glam Bridal Look',
      'Complimentary Pre-Bridal Skin Consult',
      'Priority Draping & Hair Styling',
    ],
  },
];

export function formatPkr(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-PK')}`;
}
