import type { ImageMetadata } from 'astro';

import brandLogo from '../assets/images/brand-logo.jpg';
import galleryEcoBiodegradable from '../assets/images/gallery_eco_biodegradable.jpg';
import galleryGlitterDetail from '../assets/images/gallery_glitter_detail.jpg';
import galleryGraduationGlow from '../assets/images/gallery_graduation_glow.jpg';
import galleryGroupFriends from '../assets/images/gallery_group_friends.jpg';
import galleryPartyRhinestones from '../assets/images/gallery_party_rhinestones.jpg';
import galleryRaceNeon from '../assets/images/gallery_race_neon.jpg';
import heroEditorialMakeup from '../assets/images/hero_editorial_makeup.jpg';
import partiesGlitterStation from '../assets/images/parties_glitter_station.jpg';

export interface NavLink {
  label: string;
  href: string;
}

export interface ImageContent {
  src: ImageMetadata;
  alt: string;
}

export interface SectionIntro {
  id: string;
  headingId: string;
  eyebrow: string;
  heading: string;
}

export interface SiteConfig {
  brandName: string;
  title: string;
  description: string;
  email: string;
  hours: string;
  serviceArea: string;
  whatsappUrl: string;
  footerDescription: string;
  copyright: string;
  logo: ImageMetadata;
}

export interface HeroSection {
  id: 'start';
  headingId: string;
  eyebrow: string;
  heading: string;
  description: string;
  chips: string[];
  primaryCta: NavLink;
  secondaryCta: NavLink;
  image: ImageContent;
}

export type ServiceVariant = 'featured' | 'wide' | 'compact' | 'eco';

export interface ServiceCard {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  variant: ServiceVariant;
  image?: ImageContent;
}

export interface ServicesSection extends SectionIntro {
  items: ServiceCard[];
}

export type GalleryCategory = 'all' | 'parties' | 'races' | 'graduations' | 'eco';
export type GalleryCategoryId = Exclude<GalleryCategory, 'all'>;
export type GalleryAspect = 'portrait' | 'landscape' | 'square';

export interface GalleryCategoryOption {
  id: GalleryCategory;
  label: string;
}

export interface GalleryItem {
  id: string;
  category: GalleryCategoryId;
  title: string;
  alt: string;
  aspect: GalleryAspect;
  image: ImageMetadata;
}

export interface GallerySection extends SectionIntro {
  filterLabel: string;
  categories: GalleryCategoryOption[];
  items: GalleryItem[];
}

export interface ProcessStep {
  id: string;
  step: string;
  title: string;
  description: string;
}

export interface ProcessSection extends SectionIntro {
  steps: ProcessStep[];
}

export interface PackageQuotePreset {
  hours: string;
  guests: number;
}

export interface PackageBadge {
  label: string;
  tone: 'oro' | 'eco';
}

export interface PackageItem {
  id: string;
  name: string;
  price: string;
  badge?: PackageBadge;
  featured: boolean;
  features: string[];
  ctaLabel: string;
  quotePreset: PackageQuotePreset;
}

export interface PackagesSection extends SectionIntro {
  items: PackageItem[];
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface QuoteSection extends SectionIntro {
  form: {
    eventType: {
      label: string;
      options: SelectOption[];
      defaultValue: string;
    };
    hours: {
      label: string;
      options: SelectOption[];
      defaultValue: string;
    };
    guests: {
      label: string;
      help: string;
      min: number;
      max: number;
      defaultValue: number;
    };
    date: {
      label: string;
      error: string;
    };
    submitLabel: string;
  };
  estimate: {
    eyebrow: string;
    initialRange: string;
    initialBreakdown: string;
    whatsappLabel: string;
  };
  packagePresets: Record<string, PackageQuotePreset>;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  badge?: string;
  defaultOpen?: boolean;
}

export interface FaqsSection extends SectionIntro {
  items: FaqItem[];
  helperText: string;
  helperCta: NavLink;
}

export const siteConfig: SiteConfig = {
  brandName: 'Cosmopolitan Experience',
  title: 'Cosmopolitan Experience — Event Makeup & Glitter Stations',
  description:
    'Makeup and glitter stations for parties, themed races, graduations, and brand activations.',
  email: 'hola@cosmopolitanexperience.com',
  hours: 'Mon – Sun · 07:00 – 22:00',
  serviceArea: 'Metro area & regional venues',
  whatsappUrl: 'https://wa.me/',
  footerDescription:
    'Mobile makeup and biodegradable glitter stations for parties, races, graduations, and brand activations.',
  copyright: '© 2026 Cosmopolitan Experience. All rights reserved.',
  logo: brandLogo,
};

export const navLinks: NavLink[] = [
  { label: 'Start', href: '#start' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Packages', href: '#packages' },
];

export const primaryCta: NavLink = { label: 'Book my date', href: '#quote' };

export const heroSection: HeroSection = {
  id: 'start',
  headingId: 'hero-heading',
  eyebrow: 'Event makeup',
  heading: 'Custom sparkle and makeup for every celebration',
  description:
    'Makeup and glitter stations for parties, themed races, graduations, and brand activations.',
  chips: ['Social parties', 'Races & sports', 'Graduations'],
  primaryCta,
  secondaryCta: { label: 'Message on WhatsApp', href: siteConfig.whatsappUrl },
  image: {
    src: heroEditorialMakeup,
    alt: 'Editorial portrait of festive makeup with luminous skin finish and subtle rose-gold cheek glitter',
  },
};

export const servicesSection: ServicesSection = {
  id: 'services',
  headingId: 'services-heading',
  eyebrow: 'Services by occasion',
  heading: 'A look tailored to the pace of your event',
  items: [
    {
      id: 'parties-social',
      eyebrow: 'Most requested',
      title: 'Parties and social events',
      description:
        'Mobile station with luminous looks, rhinestones, and long-wear glitter for weddings, birthdays, and seasonal gatherings.',
      href: '#packages',
      variant: 'featured',
      image: {
        src: partiesGlitterStation,
        alt: 'Mobile event makeup and glitter station with glass jars of shimmer and brushes',
      },
    },
    {
      id: 'races-sporting',
      eyebrow: 'High hold',
      title: 'Races and sporting events',
      description:
        'Neon accents and sweat-resistant formulas with quick application before the start line.',
      href: '#packages',
      variant: 'wide',
    },
    {
      id: 'graduations',
      eyebrow: 'Commencements',
      title: 'Graduations',
      description: 'Polished, camera-ready finishes built to last all night.',
      href: '#packages',
      variant: 'compact',
    },
    {
      id: 'eco-line',
      eyebrow: 'Eco line',
      title: 'Biodegradable glitter',
      description: 'Microplastic-free sparkle for outdoor events.',
      href: '#packages',
      variant: 'eco',
    },
  ],
};

export const gallerySection: GallerySection = {
  id: 'gallery',
  headingId: 'gallery-heading',
  eyebrow: 'Real results',
  heading: 'Looks created at real events',
  filterLabel: 'Filter gallery by occasion',
  categories: [
    { id: 'all', label: 'All' },
    { id: 'parties', label: 'Parties' },
    { id: 'races', label: 'Races' },
    { id: 'graduations', label: 'Graduations' },
    { id: 'eco', label: 'Eco line' },
  ],
  items: [
    {
      id: 'party-rhinestones',
      category: 'parties',
      title: 'Pearl & rose-gold eye gems',
      alt: 'Portrait of a birthday guest wearing rose-gold shimmer and pearl eye rhinestones',
      aspect: 'portrait',
      image: galleryPartyRhinestones,
    },
    {
      id: 'race-neon',
      category: 'races',
      title: 'Start-line neon accents',
      alt: 'Close-up of a runner wearing sweat-resistant pink and gold neon accents before a race',
      aspect: 'landscape',
      image: galleryRaceNeon,
    },
    {
      id: 'eco-biodegradable',
      category: 'eco',
      title: 'Plant-based botanical shimmer',
      alt: 'Macro close-up of plant-based biodegradable glitter on sunlit skin',
      aspect: 'square',
      image: galleryEcoBiodegradable,
    },
    {
      id: 'graduation-glow',
      category: 'graduations',
      title: 'Commencement luminous finish',
      alt: 'Portrait of a graduate with luminous skin finish and champagne highlight',
      aspect: 'portrait',
      image: galleryGraduationGlow,
    },
    {
      id: 'group-friends',
      category: 'parties',
      title: 'Garden party group sparkle',
      alt: 'Three friends laughing outdoors wearing matching festive cheek glitter',
      aspect: 'landscape',
      image: galleryGroupFriends,
    },
    {
      id: 'glitter-detail',
      category: 'parties',
      title: 'On-site gold leaf detail',
      alt: 'Makeup artist applying fine gold shimmer and rhinestones with a brush',
      aspect: 'square',
      image: galleryGlitterDetail,
    },
  ],
};

export const processSection: ProcessSection = {
  id: 'how-it-works',
  headingId: 'process-heading',
  eyebrow: 'Simple process',
  heading: 'From booking to the last touch-up',
  steps: [
    {
      id: 'choose-package',
      step: '01',
      title: 'Pick your package',
      description: 'Choose the station hours and artist count that fit your guest list.',
    },
    {
      id: 'hold-date',
      step: '02',
      title: 'Hold your date',
      description: 'Confirm venue timing and reserve your crew with a simple deposit.',
    },
    {
      id: 'setup',
      step: '03',
      title: 'On-site setup',
      description: 'We arrive early with lighting mirrors, chairs, and sanitized kits.',
    },
    {
      id: 'touch-ups',
      step: '04',
      title: 'Express touch-ups',
      description: 'Fast, camera-ready application keeps the line moving all event long.',
    },
  ],
};

export const packagesSection: PackagesSection = {
  id: 'packages',
  headingId: 'packages-heading',
  eyebrow: 'Transparent packages',
  heading: 'Choose the station size for your crowd',
  items: [
    {
      id: 'express',
      name: 'Express Station',
      price: '$340',
      featured: false,
      features: [
        '2 hours of service',
        '1 makeup artist',
        'Up to 25 guests',
        'Sweat-resistant option',
      ],
      ctaLabel: 'Select Express',
      quotePreset: { hours: '2', guests: 25 },
    },
    {
      id: 'social',
      name: 'Social Glitter Bar',
      price: '$580',
      badge: { label: 'Most booked', tone: 'oro' },
      featured: true,
      features: [
        '3 hours of service',
        '2 makeup artists',
        'Up to 55 guests',
        'Rhinestones and lighting mirror',
      ],
      ctaLabel: 'Select Social',
      quotePreset: { hours: '3', guests: 55 },
    },
    {
      id: 'crew',
      name: 'Festival & Race Crew',
      price: '$890',
      badge: { label: 'Eco option', tone: 'eco' },
      featured: false,
      features: [
        '4 hours of service',
        '3 makeup artists',
        'Up to 100 guests',
        'Biodegradable glitter included',
      ],
      ctaLabel: 'Select Crew',
      quotePreset: { hours: '4', guests: 100 },
    },
  ],
};

export const quoteSection: QuoteSection = {
  id: 'quote',
  headingId: 'quote-heading',
  eyebrow: 'Quick quote',
  heading: 'Calculate your station estimate',
  form: {
    eventType: {
      label: 'Event type',
      defaultValue: 'parties',
      options: [
        { value: 'parties', label: 'Parties & social' },
        { value: 'races', label: 'Races & sports' },
        { value: 'graduations', label: 'Graduations' },
        { value: 'eco', label: 'Eco outdoor event' },
      ],
    },
    hours: {
      label: 'Service hours',
      defaultValue: '3',
      options: [
        { value: '2', label: '2 hours' },
        { value: '3', label: '3 hours' },
        { value: '4', label: '4 hours' },
        { value: '5', label: '5+ hours' },
      ],
    },
    guests: {
      label: 'Estimated guests',
      help: 'Helps size the artist team for smooth flow.',
      min: 10,
      max: 500,
      defaultValue: 50,
    },
    date: {
      label: 'Event date',
      error: 'Choose a future date to check availability.',
    },
    submitLabel: 'Calculate estimate',
  },
  estimate: {
    eyebrow: 'Estimated range',
    initialRange: '$540 – $620',
    initialBreakdown:
      'Based on 3 hours for ~50 guests with 2 makeup artists, lighting mirror setup, and biodegradable glitter upgrade.',
    whatsappLabel: 'Send quote via WhatsApp',
  },
  packagePresets: Object.fromEntries(
    packagesSection.items.map((item) => [item.id, item.quotePreset]),
  ),
};

export const faqsSection: FaqsSection = {
  id: 'faqs',
  headingId: 'faqs-heading',
  eyebrow: 'Frequent questions',
  heading: 'Everything to know before booking',
  items: [
    {
      id: 'booking-time',
      question: 'How far in advance should I reserve my event date?',
      answer:
        'We recommend booking 3 to 4 weeks ahead for parties and graduations, and at least 6 weeks ahead for themed races or large group activations.',
      defaultOpen: true,
    },
    {
      id: 'outdoor-wear',
      question: 'Do the race and outdoor formulas hold up against sweat and heat?',
      answer:
        'Yes. We pair sweat-resistant primers, waterproof neon pigments, and long-wear setting mists built to stay crisp from the start line through the finish.',
    },
    {
      id: 'eco-line',
      question: 'What is included in the biodegradable glitter Eco Line?',
      answer:
        'Plant-cellulose cosmetic glitter applied with aloe-based gel primers, safe for sensitive skin and approved for outdoor parks, beaches, and sporting venues.',
      badge: 'Microplastic-free',
    },
    {
      id: 'space-lighting',
      question: 'How much space and lighting does the mobile station need on site?',
      answer:
        'A covered 2m × 2m floor area and one standard power outlet are plenty. We bring high-bar chairs, portable lighting mirrors, and sanitized kits, with battery-powered lighting for outdoor venues.',
    },
    {
      id: 'extra-hours',
      question: 'Can we add extra service hours or another makeup artist on the event day?',
      answer:
        'Extra hours can be added on site whenever the crew schedule allows, and additional makeup artists can be confirmed up to 72 hours before your event.',
    },
  ],
  helperText: 'Still have a question about your venue or schedule?',
  helperCta: { label: 'Ask on WhatsApp', href: siteConfig.whatsappUrl },
};
