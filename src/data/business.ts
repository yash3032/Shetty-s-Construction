import heroBuilding from '../assets/images/indian_hero_building_1797659944763.jpg';
import residential from '../assets/images/indian_residential_home_1797659944165.jpg';
import commercial from '../assets/images/indian_commercial_building_1797659945852.jpg';
import civilSite from '../assets/images/indian_civil_site_1797659945511.jpg';
import interior from '../assets/images/indian_interior_flat_1797659945851.jpg';
import archDetail from '../assets/images/indian_facade_detail_1797659946480.jpg';

export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'projects'
  | 'gallery'
  | 'contact'
  | 'quote';

export const BUSINESS = {
  name: "Shetty's Construction",
  shortName: "Shetty's",
  tagline: 'Your Concept Our Creation',
  category: 'Civil Construction Company',
  owner: 'Satish Shetty',
  profession: 'Civil Engineer',
  registrationType: 'Government Registered Civil Contractor',
  industry: 'Construction & Real Estate',
  mobileDisplay: '+91 88286 82810',
  mobileRaw: '8828682810',
  whatsappNumber: '918828682810',
  email: 'shettysconstruction@gmail.com',
  addressLine1: 'Shop No. 05, Opp. Sathe Samaj Mandir',
  addressLine2: 'Digha, Navi Mumbai, Maharashtra',
  fullAddress:
    'Shop No. 05, Opp. Sathe Samaj Mandir, Digha, Navi Mumbai, Maharashtra',
  cityRegion: 'Digha, Navi Mumbai',
  mission:
    'To provide reliable construction solutions with a focus on quality, customer satisfaction, and professional workmanship.',
  vision:
    "To become a trusted name in the construction industry by transforming customers' ideas into strong, beautiful, and long-lasting structures.",
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Sathe+Samaj+Mandir+Digha+Navi+Mumbai+Maharashtra',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Sathe%20Samaj%20Mandir%20Digha%20Navi%20Mumbai%20Maharashtra&t=&z=15&ie=UTF8&iwloc=&output=embed',
} as const;

export const IMAGES = {
  heroBuilding,
  residential,
  commercial,
  civilSite,
  interior,
  archDetail,
} as const;

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  description: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  deliverables: string[];
  idealFor: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential',
    index: '01',
    title: 'Residential Construction',
    summary: 'Custom homes, bungalows, and multi-storey apartment buildings.',
    description:
      'Complete execution of residential structures engineered for durability, ventilation, and practical daily living. From foundation layout and RCC framing through plastering, waterproofing, and final handover.',
    image: IMAGES.residential,
    imageAlt: 'Modern Indian residential apartment building in Navi Mumbai with teak wood accents, glass balconies, and bougainvillea',
    deliverables: [
      'Independent houses and bungalows',
      'Residential apartment buildings',
      'RCC structural frame and masonry',
      'Terrace waterproofing and external finishing',
    ],
    idealFor: 'Homeowners, plot owners, and residential developers',
  },
  {
    id: 'commercial',
    index: '02',
    title: 'Commercial Construction',
    summary: 'Offices, retail shops, and functional commercial buildings.',
    description:
      'Purpose-built commercial properties planned around structural load efficiency, clean floor plates, facade durability, and disciplined site scheduling to keep business timelines on track.',
    image: IMAGES.commercial,
    imageAlt: 'Modern Indian commercial office and retail building in Navi Mumbai with reflective glass facade and palm-lined forecourt',
    deliverables: [
      'Office buildings and business suites',
      'Ground-floor shops and showrooms',
      'External cladding, glazing, and canopies',
      'Drainage, paving, and compound works',
    ],
    idealFor: 'Business owners, landlords, and commercial investors',
  },
  {
    id: 'civil-engineering',
    index: '03',
    title: 'Civil Engineering',
    summary: 'Structural planning, site surveying, and core civil works.',
    description:
      'Hands-on civil engineering support overseen directly by Satish Shetty, covering quantity estimation, structural drawing coordination, bar bending schedules, concrete quality checks, and site layout.',
    image: IMAGES.civilSite,
    imageAlt: 'Indian civil engineer and workers inspecting RCC reinforcement columns and blueprints on site in Navi Mumbai',
    imagePosition: 'object-center',
    deliverables: [
      'Building layout and site marking',
      'RCC foundation, column, and slab works',
      'Material estimation and BOQ preparation',
      'Structural inspection and civil repairs',
    ],
    idealFor: 'New builds, industrial plots, and structural upgrades',
  },
  {
    id: 'renovation',
    index: '04',
    title: 'Renovation Work',
    summary: 'Building repair, structural restoration, and remodeling.',
    description:
      'Practical restoration and upgrade services for ageing residences, housing societies, and workspaces—addressing leakage, spalling concrete, plaster renewal, and spatial reconfiguration.',
    image: IMAGES.archDetail,
    imageAlt: 'Architectural detail of finished concrete slabs, brass louvers, and glass balustrades',
    deliverables: [
      'Structural repair and jacketing works',
      'External facade repainting and restoration',
      'Bathroom, kitchen, and terrace waterproofing',
      'Flooring replacement and layout alterations',
    ],
    idealFor: 'Existing buildings, housing societies, and older homes',
  },
  {
    id: 'interior',
    index: '05',
    title: 'Interior Work',
    summary: 'Interior finishing, carpentry, flooring, and lighting improvements.',
    description:
      'Clean, durable interior fit-outs that align seamlessly with civil work—bringing together false ceilings, concealed electrical routing, flooring, wall finishes, and custom woodwork.',
    image: IMAGES.interior,
    imageAlt: 'Freshly renovated interior room with stone tile flooring, walnut millwork, and warm cove lighting',
    deliverables: [
      'False ceiling and cove lighting installation',
      'Vitrified, marble, and granite flooring',
      'Modular carpentry, storage, and wall paneling',
      'Interior putty, primer, and architectural painting',
    ],
    idealFor: 'Flats, offices, retail interiors, and handover fit-outs',
  },
  {
    id: 'project-management',
    index: '06',
    title: 'Project Management',
    summary: 'End-to-end site supervision, scheduling, and contractor coordination.',
    description:
      'Structured day-to-day oversight of materials, labour teams, safety practices, and multi-trade coordination so owners receive consistent progress updates without daily site friction.',
    deliverables: [
      'Dedicated site supervision and stage checks',
      'Vendor, labour, and material coordination',
      'Cost tracking and work-schedule monitoring',
      'Quality inspection prior to final handover',
    ],
    idealFor: 'Outstation owners and turnkey building projects',
  },
];

export type ProjectCategory =
  | 'Residential'
  | 'Commercial'
  | 'Civil & Structural'
  | 'Renovation & Interior';

export type ProjectStatus = 'Completed' | 'Ongoing';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  location: string;
  scopeSummary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'residential-apartment-block',
    title: 'Multi-Storey Residential Apartment Scope',
    category: 'Residential',
    status: 'Completed',
    location: 'Navi Mumbai',
    scopeSummary:
      'End-to-end RCC framing, masonry, external weatherproof plastering, glass balcony railings, and common plaza paving for a contemporary residential building.',
    highlights: [
      'RCC frame construction with controlled curing schedule',
      'External facade finish with deep cantilevered balconies',
      'Basement waterproofing, plumbing shafts, and stone paving',
    ],
    image: IMAGES.heroBuilding,
    imageAlt: 'Completed modern residential and commercial apartment building illuminated at twilight',
  },
  {
    id: 'private-family-residence',
    title: 'Modern Independent Residence',
    category: 'Residential',
    status: 'Completed',
    location: 'Digha, Navi Mumbai',
    scopeSummary:
      'Full civil construction and exterior finishing for a multi-level family home incorporating teak soffits, cross-ventilated terraces, and landscaped perimeter pathways.',
    highlights: [
      'Excavation, footing layout, and framed superstructure',
      'Weather-sealed terrace slab and natural stone entrance steps',
      'Coordinated electrical, plumbing, and exterior lighting work',
    ],
    image: IMAGES.residential,
    imageAlt: 'Modern independent residential house exterior with glass balustrades and courtyard greenery',
  },
  {
    id: 'commercial-office-facade',
    title: 'Commercial Office & Retail Envelope',
    category: 'Commercial',
    status: 'Ongoing',
    location: 'Navi Mumbai Corridor',
    scopeSummary:
      'Structural execution and architectural envelope work for a modern office complex featuring shaded glass facades, brushed concrete entrance canopy, and granite approach plaza.',
    highlights: [
      'Heavy-duty commercial floor slabs and column grid',
      'Cantilevered entrance canopy with architectural soffit lighting',
      'Accessible stone walkways and perimeter stormwater drainage',
    ],
    image: IMAGES.commercial,
    imageAlt: 'Commercial office building featuring tinted glass curtain wall and concrete canopy',
  },
  {
    id: 'rcc-superstructure-supervision',
    title: 'RCC Superstructure & Site Supervision',
    category: 'Civil & Structural',
    status: 'Ongoing',
    location: 'Digha & Surrounding Areas',
    scopeSummary:
      'Active structural construction stage encompassing reinforcement checking, column shuttering, concrete pouring coordination, and drawing-to-site alignment checks.',
    highlights: [
      'Bar bending and cover verification prior to slab casting',
      'Stage-by-stage level alignment and plumb inspections',
      'Daily progress logs and coordinated material procurement',
    ],
    image: IMAGES.civilSite,
    imageAlt: 'Indian civil engineer supervising RCC column reinforcement and blueprint checks on a Navi Mumbai site',
    imagePosition: 'object-center',
  },
  {
    id: 'facade-restoration-louvers',
    title: 'Exterior Facade & Balcony Upgrade',
    category: 'Renovation & Interior',
    status: 'Completed',
    location: 'Navi Mumbai',
    scopeSummary:
      'Architectural renovation of concrete slabs, glass balustrades, and vertical sun-shading louvers designed to refresh structural appearance and weather resistance.',
    highlights: [
      'Concrete edge repair and protective anti-carbonation coating',
      'Precision installation of vertical shading fins',
      'Laminated glass railing alignment and sealant detailing',
    ],
    image: IMAGES.archDetail,
    imageAlt: 'Renovated building corner with golden louver fins and clean glass railings',
  },
  {
    id: 'modern-interior-fitout',
    title: 'Residential & Workspace Interior Fit-Out',
    category: 'Renovation & Interior',
    status: 'Completed',
    location: 'Digha, Navi Mumbai',
    scopeSummary:
      'Complete interior civil and finishing package pairing large-format stone flooring, recessed cove ceilings, bespoke wood millwork, and warm architectural lighting.',
    highlights: [
      'Seamless stone floor laying with flush skirting detail',
      'Gypsum false ceiling with concealed warm LED cove channels',
      'Custom walnut cabinetry and low-VOC matte wall finishes',
    ],
    image: IMAGES.interior,
    imageAlt: 'Contemporary renovated interior with honed stone floors and warm cove lighting',
  },
];

export type GalleryCategory =
  | 'All'
  | 'Exterior'
  | 'Residential'
  | 'Commercial'
  | 'Site Work'
  | 'Interiors';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Twilight Residential & Commercial Elevation',
    category: 'Exterior',
    caption: 'Clean concrete geometry paired with recessed balcony lighting and landscaped stone plaza.',
    image: IMAGES.heroBuilding,
    imageAlt: 'Modern mid-rise building illuminated at dusk against a deep navy sky',
  },
  {
    id: 'gal-2',
    title: 'Contemporary Family Residence',
    category: 'Residential',
    caption: 'Layered white stucco volumes softened by warm timber soffits and glass balustrades.',
    image: IMAGES.residential,
    imageAlt: 'Daylight exterior photograph of a modern residential bungalow',
  },
  {
    id: 'gal-3',
    title: 'Corporate Facade & Entrance Canopy',
    category: 'Commercial',
    caption: 'Dark glass curtain wall integrated with sunshades and a cantilevered concrete arrival porch.',
    image: IMAGES.commercial,
    imageAlt: 'Modern office building exterior at golden hour',
  },
  {
    id: 'gal-4',
    title: 'Reinforced Concrete Framing Stage',
    category: 'Site Work',
    caption: 'Blueprint verification, reinforcement bar detailing, and organised column casting on site.',
    image: IMAGES.civilSite,
    imageAlt: 'Indian civil engineering team inspecting steel rebar columns and concrete pump deck on site',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-5',
    title: 'Interior Finishing & Cove Lighting',
    category: 'Interiors',
    caption: 'Honed stone flooring, custom timber millwork, and balanced indirect ceiling illumination.',
    image: IMAGES.interior,
    imageAlt: 'Completed modern interior living and workspace room',
  },
  {
    id: 'gal-6',
    title: 'Cantilever & Louver Detail',
    category: 'Exterior',
    caption: 'Sharp concrete slab edges contrasted with warm brass-toned vertical fins against a clear sky.',
    image: IMAGES.archDetail,
    imageAlt: 'Low-angle corner photograph of a modern building with golden louvers',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Site Visit & Consultation',
    description:
      'Meet Satish Shetty at your site or our Digha office to discuss project goals, plot dimensions, and budget expectations.',
  },
  {
    step: '02',
    title: 'Planning & Estimation',
    description:
      'Review structural drawings, material specifications, clear scope breakdowns, and a realistic execution timeline.',
  },
  {
    step: '03',
    title: 'Construction & Supervision',
    description:
      'Execute excavation, RCC framing, masonry, and finishing works with direct civil engineering oversight at every stage.',
  },
  {
    step: '04',
    title: 'Inspection & Handover',
    description:
      'Final quality checks on finishes, waterproofing, and services before handing over a durable, ready-to-use structure.',
  },
];

export const CORE_VALUES = [
  {
    index: '01',
    title: 'Engineering Precision',
    description:
      'Every stage—from site layout and foundation depth to reinforcement alignment—is guided by civil engineering discipline.',
  },
  {
    index: '02',
    title: 'Quality Workmanship',
    description:
      'Consistent attention to material grade, concrete curing, plaster finish, and waterproofing for structures built to last.',
  },
  {
    index: '03',
    title: 'Dependable Scheduling',
    description:
      'Clear milestone planning and coordinated labour supervision to keep construction moving steadily toward handover.',
  },
  {
    index: '04',
    title: 'Customer Satisfaction',
    description:
      'Straightforward communication with property owners from the initial estimate through completion.',
  },
];

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    "Hello Shetty's Construction, I would like to discuss a construction project inquiry.";
  const encoded = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encoded}`;
}
