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

export type GalleryCategory = 'all' | 'weddings' | 'social' | 'corporate' | 'themed';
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
  title: 'Glitter, gemas y beauty touch-ups | Querétaro y San Miguel de Allende',
  description:
    'Servicio móvil de glitter, gemas y beauty touch-ups para bodas, eventos sociales, corporativos y fiestas temáticas en Querétaro y San Miguel de Allende.',
  email: 'hola@cosmopolitanexperience.com',
  hours: 'Lun – Dom · 07:00 – 22:00',
  serviceArea: 'Querétaro y San Miguel de Allende',
  whatsappUrl: 'https://wa.me/',
  footerDescription:
    'Estación móvil de glitter biodegradable, gemas y beauty touch-ups para bodas, eventos sociales, corporativos y fiestas temáticas en Querétaro y San Miguel de Allende.',
  copyright: '© 2026 Cosmopolitan Experience. Todos los derechos reservados.',
  logo: brandLogo,
};

export const navLinks: NavLink[] = [
  { label: 'Inicio', href: '#start' },
  { label: 'Servicios', href: '#services' },
  { label: 'Galería', href: '#gallery' },
  { label: 'Cómo funciona', href: '#how-it-works' },
  { label: 'Paquetes', href: '#packages' },
];

export const primaryCta: NavLink = { label: 'Reserva tu fecha', href: '#quote' };

export const heroSection: HeroSection = {
  id: 'start',
  headingId: 'hero-heading',
  eyebrow: 'Servicio móvil para bodas y eventos',
  heading: 'Glitter, gemas y beauty touch-ups en Querétaro y San Miguel de Allende',
  description:
    'Llevamos glitter biodegradable, gemas y retoques de belleza a bodas, eventos sociales, corporativos y fiestas temáticas en Querétaro y San Miguel de Allende.',
  chips: ['Bodas', 'Eventos sociales', 'Corporativos', 'Fiestas temáticas'],
  primaryCta,
  secondaryCta: { label: 'Escríbenos por WhatsApp', href: siteConfig.whatsappUrl },
  image: {
    src: heroEditorialMakeup,
    alt: 'Retrato editorial con maquillaje festivo, acabado luminoso y glitter rosa dorado en las mejillas',
  },
};

export const servicesSection: ServicesSection = {
  id: 'services',
  headingId: 'services-heading',
  eyebrow: 'Servicios para eventos',
  heading: 'Glitter, gemas y beauty touch-ups para cada celebración',
  items: [
    {
      id: 'glitter-gems',
      eyebrow: 'Más solicitado',
      title: 'Glitter, gemas y beauty touch-ups',
      description:
        'Estación móvil con glitter biodegradable, gemas y retoques de belleza para bodas, eventos sociales, corporativos y fiestas temáticas.',
      href: '#packages',
      variant: 'featured',
      image: {
        src: partiesGlitterStation,
        alt: 'Estación móvil de maquillaje y glitter para eventos con frascos de brillo y brochas',
      },
    },
    {
      id: 'weddings-social',
      eyebrow: 'Bodas y sociales',
      title: 'Bodas y eventos sociales',
      description:
        'Looks luminosos con gemas, glitter y beauty touch-ups de larga duración para novias, invitados y celebraciones especiales.',
      href: '#packages',
      variant: 'wide',
    },
    {
      id: 'corporate-themed',
      eyebrow: 'Corporativos y temáticas',
      title: 'Corporativos y fiestas temáticas',
      description:
        'Estaciones de glitter y gemas para activaciones de marca, fiestas temáticas y celebraciones privadas.',
      href: '#packages',
      variant: 'compact',
    },
    {
      id: 'eco-line',
      eyebrow: 'Línea eco',
      title: 'Glitter biodegradable',
      description:
        'Brillo libre de microplásticos para fiestas temáticas y eventos al aire libre en Querétaro y San Miguel de Allende.',
      href: '#packages',
      variant: 'eco',
    },
  ],
};

export const gallerySection: GallerySection = {
  id: 'gallery',
  headingId: 'gallery-heading',
  eyebrow: 'Resultados reales',
  heading: 'Galería de glitter y gemas en eventos',
  filterLabel: 'Filtrar galería por tipo de evento',
  categories: [
    { id: 'all', label: 'Todo' },
    { id: 'weddings', label: 'Bodas' },
    { id: 'social', label: 'Sociales' },
    { id: 'corporate', label: 'Corporativos' },
    { id: 'themed', label: 'Fiestas temáticas' },
  ],
  items: [
    {
      id: 'party-rhinestones',
      category: 'weddings',
      title: 'Gemas y glitter para invitadas de boda',
      alt: 'Retrato de invitada con glitter rosa dorado y gemas de perla alrededor de los ojos',
      aspect: 'portrait',
      image: galleryPartyRhinestones,
    },
    {
      id: 'race-neon',
      category: 'themed',
      title: 'Brillo neón para fiesta temática',
      alt: 'Detalle de maquillaje con acentos neón rosa y dorado para fiesta temática',
      aspect: 'landscape',
      image: galleryRaceNeon,
    },
    {
      id: 'eco-biodegradable',
      category: 'weddings',
      title: 'Glitter biodegradable para bodas al aire libre',
      alt: 'Primer plano de glitter biodegradable de origen vegetal sobre piel iluminada por el sol',
      aspect: 'square',
      image: galleryEcoBiodegradable,
    },
    {
      id: 'graduation-glow',
      category: 'social',
      title: 'Beauty touch-up para evento social',
      alt: 'Retrato de invitada con acabado luminoso y toque de luz champagne',
      aspect: 'portrait',
      image: galleryGraduationGlow,
    },
    {
      id: 'group-friends',
      category: 'social',
      title: 'Glitter para celebraciones con amigas',
      alt: 'Tres amigas sonriendo al aire libre con glitter festivo en las mejillas',
      aspect: 'landscape',
      image: galleryGroupFriends,
    },
    {
      id: 'glitter-detail',
      category: 'corporate',
      title: 'Estación de gemas para activación de marca',
      alt: 'Artista de belleza aplicando brillo dorado y gemas con brocha',
      aspect: 'square',
      image: galleryGlitterDetail,
    },
  ],
};

export const processSection: ProcessSection = {
  id: 'how-it-works',
  headingId: 'process-heading',
  eyebrow: 'Proceso simple',
  heading: 'De la reserva al último beauty touch-up',
  steps: [
    {
      id: 'choose-package',
      step: '01',
      title: 'Elige tu paquete',
      description:
        'Selecciona horas de servicio y tamaño del equipo según tu evento y número de invitados.',
    },
    {
      id: 'hold-date',
      step: '02',
      title: 'Aparta tu fecha',
      description: 'Confirma sede, horario y reserva tu fecha con un anticipo sencillo.',
    },
    {
      id: 'setup',
      step: '03',
      title: 'Montaje en tu sede',
      description:
        'Llegamos temprano a Querétaro o San Miguel de Allende con espejos iluminados, sillas y kits sanitizados.',
    },
    {
      id: 'touch-ups',
      step: '04',
      title: 'Beauty touch-ups',
      description:
        'Aplicamos glitter, gemas y retoques rápidos para que todos luzcan listos para las fotos.',
    },
  ],
};

export const packagesSection: PackagesSection = {
  id: 'packages',
  headingId: 'packages-heading',
  eyebrow: 'Paquetes transparentes',
  heading: 'Elige el tamaño de estación para tu evento',
  items: [
    {
      id: 'express',
      name: 'Estación Express',
      price: '$340',
      featured: false,
      features: [
        '2 horas de servicio',
        '1 artista de belleza',
        'Hasta 25 invitados',
        'Opción resistente al sudor',
      ],
      ctaLabel: 'Elegir Express',
      quotePreset: { hours: '2', guests: 25 },
    },
    {
      id: 'social',
      name: 'Glitter Bar Social',
      price: '$580',
      badge: { label: 'Más reservado', tone: 'oro' },
      featured: true,
      features: [
        '3 horas de servicio',
        '2 artistas de belleza',
        'Hasta 55 invitados',
        'Gemas, espejo iluminado y glitter',
      ],
      ctaLabel: 'Elegir Social',
      quotePreset: { hours: '3', guests: 55 },
    },
    {
      id: 'crew',
      name: 'Equipo Festival y Eventos',
      price: '$890',
      badge: { label: 'Opción eco', tone: 'eco' },
      featured: false,
      features: [
        '4 horas de servicio',
        '3 artistas de belleza',
        'Hasta 100 invitados',
        'Glitter biodegradable incluido',
      ],
      ctaLabel: 'Elegir Equipo',
      quotePreset: { hours: '4', guests: 100 },
    },
  ],
};

export const quoteSection: QuoteSection = {
  id: 'quote',
  headingId: 'quote-heading',
  eyebrow: 'Cotización rápida',
  heading: 'Calcula tu estación de glitter y beauty',
  form: {
    eventType: {
      label: 'Tipo de evento',
      defaultValue: 'weddings',
      options: [
        { value: 'weddings', label: 'Boda' },
        { value: 'social', label: 'Evento social' },
        { value: 'corporate', label: 'Evento corporativo' },
        { value: 'themed', label: 'Fiesta temática' },
      ],
    },
    hours: {
      label: 'Horas de servicio',
      defaultValue: '3',
      options: [
        { value: '2', label: '2 horas' },
        { value: '3', label: '3 horas' },
        { value: '4', label: '4 horas' },
        { value: '5', label: '5+ horas' },
      ],
    },
    guests: {
      label: 'Invitados estimados',
      help: 'Nos ayuda a dimensionar el equipo para que todos fluyan sin esperas.',
      min: 10,
      max: 500,
      defaultValue: 50,
    },
    date: {
      label: 'Fecha del evento',
      error: 'Elige una fecha futura para revisar disponibilidad.',
    },
    submitLabel: 'Calcular estimación',
  },
  estimate: {
    eyebrow: 'Rango estimado',
    initialRange: '$540 – $620',
    initialBreakdown:
      'Basado en 3 horas para ~50 invitados con 2 artistas, espejo de iluminación y glitter biodegradable incluido.',
    whatsappLabel: 'Enviar cotización por WhatsApp',
  },
  packagePresets: Object.fromEntries(
    packagesSection.items.map((item) => [item.id, item.quotePreset]),
  ),
};

export const faqsSection: FaqsSection = {
  id: 'faqs',
  headingId: 'faqs-heading',
  eyebrow: 'Preguntas frecuentes',
  heading: 'Todo lo que necesitas saber antes de reservar',
  items: [
    {
      id: 'booking-time',
      question: '¿Con cuánta anticipación debo reservar mi fecha?',
      answer:
        'Recomendamos reservar de 3 a 4 semanas antes para bodas, eventos sociales y corporativos, y al menos 6 semanas antes para fiestas temáticas o eventos con muchos invitados en Querétaro y San Miguel de Allende.',
      defaultOpen: true,
    },
    {
      id: 'coverage',
      question: '¿Dónde prestan el servicio de glitter y beauty touch-ups?',
      answer:
        'Atendemos Querétaro, San Miguel de Allende y zonas cercanas con servicio móvil. Compártenos la sede, fecha y horario de tu evento para confirmar disponibilidad y cobertura.',
    },
    {
      id: 'services',
      question: '¿Qué incluye el servicio de glitter, gemas (gems) y beauty touch-ups?',
      answer:
        'Instalamos una estación móvil con glitter biodegradable, gemas, espejos iluminados y artistas de belleza para retoques de maquillaje, brillo y detalles listos para fotos.',
    },
    {
      id: 'wear',
      question: '¿El glitter y las gemas duran todo el evento?',
      answer:
        'Sí. Usamos fórmulas de larga duración y técnicas de fijación para bodas, eventos sociales, corporativos y fiestas temáticas, con opciones resistentes al sudor y al calor.',
    },
    {
      id: 'eco-line',
      question: '¿Qué es la línea de glitter biodegradable?',
      answer:
        'Es glitter de celulosa vegetal aplicado con geles de aloe, seguro para pieles sensibles y adecuado para eventos al aire libre, parques, playas y sedes en Querétaro y San Miguel de Allende.',
      badge: 'Libre de microplásticos',
    },
    {
      id: 'space-lighting',
      question: '¿Cuánto espacio e iluminación necesita la estación móvil?',
      answer:
        'Bastan 2 m × 2 m de superficie cubierta y un contacto eléctrico estándar. Llevamos sillas altas, espejos de iluminación portátiles y kits sanitizados, con opción de iluminación a batería para sedes al aire libre.',
    },
    {
      id: 'extra-hours',
      question: '¿Puedo agregar horas extra o más artistas el día del evento?',
      answer:
        'Sí, las horas extra se pueden añadir en sitio según la agenda del equipo y artistas adicionales se confirman hasta 72 horas antes del evento.',
    },
  ],
  helperText: '¿Tienes dudas sobre tu sede o tipo de evento?',
  helperCta: { label: 'Pregunta por WhatsApp', href: siteConfig.whatsappUrl },
};
