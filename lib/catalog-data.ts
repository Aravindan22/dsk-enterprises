import type { StaticImageData } from 'next/image';

import heroCommercialKitchenImg from '@/src/assets/images/hero_commercial_kitchen_1796223132099.jpg';
import productMilkBoilerImg from '@/src/assets/images/product_milk_boiler_1796223133162.jpg';
import productInductionWokImg from '@/src/assets/images/product_induction_wok_1796223133347.jpg';
import productFilterCoffeeImg from '@/src/assets/images/product_filter_coffee_1796223133820.jpg';
import salemShowroomImg from '@/src/assets/images/salem_showroom_1796223135371.jpg';

export const SITE_IMAGES = {
  heroCommercialKitchen: heroCommercialKitchenImg,
  productMilkBoiler: productMilkBoilerImg,
  productInductionWok: productInductionWokImg,
  productFilterCoffee: productFilterCoffeeImg,
  salemShowroom: salemShowroomImg,
};

export type EquipmentCategory = 'all' | 'cooking' | 'beverage' | 'cookware';

export interface EquipmentItem {
  id: string;
  category: Exclude<EquipmentCategory, 'all'>;
  title: string;
  subtitle: string;
  tag: string;
  tagTone: 'secondary' | 'primary' | 'whatsapp';
  specMetric: string;
  description: string;
  footerSku: string;
  image?: StaticImageData;
  imageAlt?: string;
  technicalHighlights: string[];
  capacityOptions: string[];
}

export const EQUIPMENT_ITEMS: EquipmentItem[] = [
  {
    id: 'induction-cooking',
    category: 'cooking',
    title: 'Induction Cooking Systems',
    subtitle: 'Pradeep Aeonic · Zero Open Flame',
    tag: '85–90% Efficiency',
    tagTone: 'secondary',
    specMetric: '3.5kW / 5kW',
    description:
      'Tabletop wok units (PA-TCT-03 / 05) and 3-phase bulk induction cauldrons that cut monthly LPG bills.',
    footerSku: 'PA-TCT-03 · 3-Phase',
    image: productInductionWokImg,
    imageAlt: 'Pradeep Aeonic Commercial Induction System',
    technicalHighlights: [
      'Heavy-gauge SS 304 housing with high-impact ceramic glass well',
      '8-step rotary magnetic power control with live LED kW readout',
      'Reduces kitchen ambient heat and eliminates open LPG cylinders',
    ],
    capacityOptions: ['3.5kW Tabletop Wok', '5.0kW Heavy Wok', '15kW 3-Phase Cauldron'],
  },
  {
    id: 'milk-water-boilers',
    category: 'beverage',
    title: 'Milk & Water Boilers',
    subtitle: 'Pradeep iBrew · PUF Double-Wall',
    tag: 'Best Seller',
    tagTone: 'secondary',
    specMetric: '5L – 30L',
    description:
      'Keeps milk steaming hot for 6+ hours without reheating or scorching. Dual food-grade dispenser taps.',
    footerSku: '12L · 20L · 30L',
    image: productMilkBoilerImg,
    imageAlt: 'Pradeep iBrew PUF Insulated Milk Boiler',
    technicalHighlights: [
      'High-density PUF insulation maintains serving temperature for 6+ hours',
      'Indirect water-jacket heating prevents milk scorching or skinning',
      'Food-grade SS 304 inner vessel with dual drip-free dispenser taps',
    ],
    capacityOptions: ['5 Litre', '12 Litre', '20 Litre', '30 Litre'],
  },
  {
    id: 'tea-coffee-brewers',
    category: 'beverage',
    title: 'Tea & Coffee Brewers',
    subtitle: 'Pradeep iBrew · High Footfall',
    tag: 'HORECA Standard',
    tagTone: 'primary',
    specMetric: '5L – 15L',
    description:
      'Authentic South Indian filter coffee decoction systems, karak chai dispensers, and continuous brewers.',
    footerSku: 'Filter Brewer · 5L Tea',
    image: productFilterCoffeeImg,
    imageAlt: 'South Indian Filter Coffee Brewer',
    technicalHighlights: [
      'Perforated SS 304 decoction basket calibrated for South Indian roast blends',
      'Thermostatic temperature cut-off with sight-glass level indicator',
      'Built for highway tiffin centres, bakeries, and corporate canteens',
    ],
    capacityOptions: ['5L Tea Dispenser', '10L Filter Brewer', '15L Twin Boiler'],
  },
  {
    id: 'commercial-kitchen-equipment',
    category: 'cooking',
    title: 'Commercial Kitchen Equipment',
    subtitle: 'Pradeep Stainless Kitchen',
    tag: 'Heavy Duty',
    tagTone: 'primary',
    specMetric: 'SS 304',
    description:
      'Food-grade SS 304 work tables, commercial sinks, bain-marie warmers, and electric deep fryers for daily service.',
    footerSku: 'Work Tables · Bain Marie',
    technicalHighlights: [
      '16-gauge SS 304 prep tops reinforced with square tubular under-bracing',
      'Thermostat-controlled wet & dry bain-marie buffet warmers',
      'Single and twin-basket electric deep fryers with cold-zone oil tanks',
    ],
    capacityOptions: ['Work Tables (4–8 ft)', '4/6-Pan Bain Marie', 'Twin 12L Fryer'],
  },
  {
    id: 'ss-cookware-hotpots',
    category: 'cookware',
    title: 'SS Cookware & Hotpots',
    subtitle: 'Pradeep Triply SS 304',
    tag: 'NSF Certified',
    tagTone: 'whatsapp',
    specMetric: '3.5L – 170L',
    description:
      'Heavy-duty triply casseroles, bulk stock pots up to 170L, frying pans, and thermal hotpots for buffets.',
    footerSku: 'Casseroles 20L · Stock Pots 50L',
    technicalHighlights: [
      '3-layer bonded construction (SS 304 + Aluminium core + SS 430 induction base)',
      'Riveted cool-touch tubular handles rated for full commercial loads',
      'NSF-certified hygiene finish with zero food-reactive coatings',
    ],
    capacityOptions: ['3.5L – 20L Casseroles', '30L – 170L Stock Pots', 'Thermal Hotpots'],
  },
  {
    id: 'infrastructure-chafers',
    category: 'cookware',
    title: 'Infrastructure & Chafers',
    subtitle: 'Pradeep Stainless · Buffet Line',
    tag: 'Custom Fit',
    tagTone: 'primary',
    specMetric: 'GN 1/1 · 1/2',
    description:
      'Modular SS storage racks, exhaust hoods, GN food pans, serving trolleys, and luxury copper PVD chafing dishes.',
    footerSku: 'GN Pans · Copper Chafers',
    technicalHighlights: [
      'Standardised Gastronorm (GN 1/1, 1/2, 1/3) pans in 65mm–200mm depths',
      'Hydraulic roll-top and copper PVD buffet chafers for mandapams & hotels',
      '4-tier slotted & solid SS 304 dry-store racks and service trolleys',
    ],
    capacityOptions: ['GN 1/1 & 1/2 Pan Sets', '4-Tier Storage Racks', 'Copper PVD Chafers'],
  },
];

export type IndustryId = 'rest' | 'cater' | 'cloud';

export interface IndustryPackage {
  id: IndustryId;
  label: string;
  headline: string;
  description: string;
  items: string[];
  guidanceTitle: string;
  guidanceText: string;
  ctaLabel: string;
  quoteTopic: string;
}

export const INDUSTRY_PACKAGES: IndustryPackage[] = [
  {
    id: 'rest',
    label: 'Restaurants & Cafés',
    headline: 'High-Speed Daily Service Package',
    description:
      'Sized for South Indian tiffin centres, highway veg restaurants, and urban cafés requiring rapid beverage output and durable prep stations.',
    items: [
      'South Indian Filter Coffee Brewer',
      'PUF Milk Boiler (12L / 20L)',
      'Commercial Induction Wok (3.5kW)',
      'SS 304 Bain Marie & Work Tables',
    ],
    guidanceTitle: 'Free Sizing Guidance',
    guidanceText:
      'Share your daily cover count and kitchen floor dimensions — our Salem team will recommend exact Pradeep capacities.',
    ctaLabel: 'Get Restaurant Package Quote',
    quoteTopic: 'Restaurant & Café Package',
  },
  {
    id: 'cater',
    label: 'Catering & Mandapams',
    headline: 'Bulk Banquet & Kalyana Mandapam Package',
    description:
      'Engineered for 500–3,000+ guest events, outdoor caterers, and marriage halls needing heavy-gauge vessels and buffet presentation.',
    items: [
      'Triply SS 304 Cookware (up to 170L)',
      '3-Phase Bulk Induction Cauldrons',
      'Insulated Thermal Hotpots',
      'Copper PVD Buffet Chafing Dishes',
    ],
    guidanceTitle: 'Bulk Order Pricing',
    guidanceText:
      'Direct dealer pricing on full mandapam vessel sets with genuine Pradeep manufacturer warranty.',
    ctaLabel: 'Get Catering Package Quote',
    quoteTopic: 'Catering & Mandapam Package',
  },
  {
    id: 'cloud',
    label: 'Cloud Kitchens & QSR',
    headline: 'Compact Cloud Kitchen & QSR Package',
    description:
      'Space-optimized electric and induction equipment with low power draw and zero open-flame heat for compact delivery kitchens.',
    items: [
      'Tabletop Induction Ranges (3.5kW)',
      'Electric Deep Fryers & Steamers',
      'GN Food Pans (1/1 & 1/2)',
      'Modular SS Storage Shelving',
    ],
    guidanceTitle: 'Fast Launch Support',
    guidanceText:
      'Ready stock available at our Salem showroom for rapid dispatch across all 12 districts.',
    ctaLabel: 'Get Cloud Kitchen Quote',
    quoteTopic: 'Cloud Kitchen & QSR Package',
  },
];

export interface DistrictInfo {
  name: string;
  isHq?: boolean;
  dispatchWindow: string;
}

export const DISTRICTS: DistrictInfo[] = [
  { name: 'Salem (HQ)', isHq: true, dispatchWindow: 'Same-day showroom pickup or local delivery' },
  { name: 'Hosur', dispatchWindow: '24-hour direct highway dispatch via NH-44' },
  { name: 'Erode', dispatchWindow: 'Same-day or next-morning dispatch (65 km)' },
  { name: 'Tiruchirappalli', dispatchWindow: '24-hour direct commercial transport' },
  { name: 'Thanjavur', dispatchWindow: '24–36 hour scheduled delta route dispatch' },
  { name: 'Namakkal', dispatchWindow: 'Same-day dispatch from Meyyanur hub (55 km)' },
  { name: 'Karur', dispatchWindow: 'Next-morning dispatch for bulk & single SKUs' },
  { name: 'Dharmapuri', dispatchWindow: 'Same-day or next-morning highway dispatch' },
  { name: 'Krishnagiri', dispatchWindow: '24-hour direct NH-44 route dispatch' },
  { name: 'Thiruvannamalai', dispatchWindow: '24-hour scheduled commercial delivery' },
  { name: 'Tirupathur', dispatchWindow: '24-hour highway route dispatch' },
  { name: 'Kallakurichi', dispatchWindow: 'Same-day or next-morning dispatch' },
];

export interface TestimonialItem {
  initials: string;
  name: string;
  business: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    initials: 'SK',
    name: 'S. Kumaran',
    business: 'Annapoorna Grand, Salem',
    quote:
      '“Procured complete Pradeep stainless cookware and milk boilers for our hotel. Their Meyyanur showroom allowed us to inspect all models in person.”',
  },
  {
    initials: 'AR',
    name: 'Anand Rangarajan',
    business: 'Kavery Refreshments, Erode',
    quote:
      '“DSK supplied our high-volume tea and filter coffee brewers. The insulated boilers keep milk hot without reheating, saving immense power.”',
  },
  {
    initials: 'MN',
    name: 'M. Nallasamy',
    business: 'Royal Residency, Tiruchirappalli',
    quote:
      '“We rely on Pradeep NSF-certified triply cookware and bulk induction systems supplied by DSK. Genuine quality backed by manufacturer support.”',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'authorised-dealer',
    question: 'Is DSK Enterprises an official authorised dealer of Pradeep Stainless Kitchen?',
    answer:
      'Yes. Every item is 100% genuine Pradeep commercial kitchen or beverage equipment with direct manufacturer warranty and documentation.',
  },
  {
    id: 'salem-showroom',
    question: 'Can we inspect equipment at your Salem showroom before ordering?',
    answer:
      'Yes, visit our Meyyanur Junction Main Road showroom Monday through Saturday (9:30 AM – 7:30 PM) to test capacities and build quality in person.',
  },
  {
    id: 'induction-vs-lpg',
    question: 'Why choose commercial induction systems over LPG gas?',
    answer:
      'Pradeep Aeonic induction units deliver 85–90% thermal efficiency with zero open flames, lowering monthly fuel bills and kitchen ambient heat.',
  },
];

export const CONTACT_INFO = {
  brandName: 'DSK Kitchen Solutions',
  legalName: 'DSK Enterprises',
  phoneDisplay: '+91 89399 39988',
  phoneHref: 'tel:+918939939988',
  landlineDisplay: '089399 39988',
  whatsappNumber: '918939939988',
  email: 'dskenterprises.salem@gmail.com',
  address: 'Ground floor, 116/28/3, Junction Main Road, Meyyanur, Salem – 636004',
  hours: 'Mon–Sat · 9:30 AM – 7:30 PM',
};
