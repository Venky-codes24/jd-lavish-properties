export const PROPERTY_CATEGORIES = [
  'All Properties',
  'Residential',
  'Luxury Villas',
  'Apartments',
  'Commercial',
];

export const PROPERTIES = [
  {
    id: 'aurelia-courtyard-villa',
    name: 'The Aurelia Courtyard Villa',
    location: 'Beverly Hills Enclave, California',
    price: '$14,800,000',
    type: 'Luxury Villas',
    bedrooms: 6,
    bathrooms: 8,
    area: '9,400 sq ft',
    image: '/images/prop-villa.jpg',
    summary:
      'A serene architectural sanctuary crafted in warm limestone and dark bronze, organized around a sunlit central courtyard and zero-edge reflection pool.',
    highlights: [
      'Cantilevered limestone terrace with panoramic canyon views',
      'Private temperature-controlled wine gallery & tasting salon',
      'Double-height arrival gallery with bespoke oak millwork',
      'Detached guest pavilion overlooking manicured olive groves',
    ],
  },
  {
    id: 'belgravia-sky-penthouse',
    name: 'Belgravia Sky Penthouse',
    location: 'Knightsbridge & Belgravia, London',
    price: '$11,250,000',
    type: 'Apartments',
    bedrooms: 4,
    bathrooms: 5,
    area: '5,150 sq ft',
    image: '/images/prop-penthouse.jpg',
    summary:
      'A full-floor sky residence defined by double-height bronze-framed glazing, sculpted travertine hearth, and uninterrupted sunset skyline vistas.',
    highlights: [
      'Direct private lift access into a formal travertine foyer',
      'Wrap-around landscaped sky terrace for private entertaining',
      'Bespoke Italian walnut library and formal dining salon',
      '24-hour dedicated concierge and private underground valet',
    ],
  },
  {
    id: 'veranda-heritage-residence',
    name: 'The Veranda Heritage Residence',
    location: 'Upper East Side Historic District, New York',
    price: '$18,500,000',
    type: 'Residential',
    bedrooms: 5,
    bathrooms: 6,
    area: '7,800 sq ft',
    image: '/images/prop-residence.jpg',
    summary:
      'Timeless carved limestone proportions reimagined for contemporary living, featuring tall arched bronze casements and a private walled garden.',
    highlights: [
      'Restored classical limestone facade with private forecourt',
      'Sun-drenched conservatory opening onto a south-facing garden',
      'Full-floor primary suite with dual dressing rooms',
      'Private wellness floor with cedar sauna and plunge suite',
    ],
  },
  {
    id: 'meridian-architectural-atrium',
    name: 'Meridian Architectural Atrium',
    location: 'Financial & Cultural Core, Zurich',
    price: '$24,000,000',
    type: 'Commercial',
    bedrooms: null,
    bathrooms: 8,
    area: '18,200 sq ft',
    suitesLabel: '6 Executive Floors',
    image: '/images/prop-commercial.jpg',
    summary:
      'A boutique Grade-A flagship commercial address pairing a monumental travertine-and-glass atrium with bespoke private office suites.',
    highlights: [
      'Signature triple-height travertine reception atrium',
      'Column-free architectural floorplates with acoustic glazing',
      'Private rooftop boardroom terrace for executive gatherings',
      'High-security private subterranean arrival lounge',
    ],
  },
  {
    id: 'sovereign-ridge-estate',
    name: 'Sovereign Ridge Estate',
    location: 'Montecito Foothills, California',
    price: '$16,400,000',
    type: 'Luxury Villas',
    bedrooms: 7,
    bathrooms: 9,
    area: '11,200 sq ft',
    image: '/images/prop-estate.jpg',
    summary:
      'Positioned along a tranquil hillside crest, this modernist cedar, architectural concrete, and dark bronze residence blends seamlessly into ancient oaks.',
    highlights: [
      '2.4 acres of terraced architectural gardens and walking paths',
      'Floor-to-ceiling disappearing glass walls to covered loggias',
      'Resort-scale lap pool with sunken limestone fire lounge',
      'Dedicated collector gallery and climate-regulated vault',
    ],
  },
  {
    id: 'solstice-coastal-sanctuary',
    name: 'Solstice Terrace Residence',
    location: 'Riviera Headland, Southern Europe',
    price: '$13,900,000',
    type: 'Residential',
    bedrooms: 5,
    bathrooms: 6,
    area: '6,900 sq ft',
    image: '/images/prop-coastal.jpg',
    summary:
      'An understated sun-drenched residence framed by expansive limestone terraces, cantilevered shade awnings, and a private reflection pool.',
    highlights: [
      'Seamless indoor-outdoor glazing opening to poolside terraces',
      'Expansive limestone sun decks bordered by manicured greenery',
      'Architectural cantilevered canopy for shaded outdoor dining',
      'Upper-level glass terrace suite capturing bright afternoon light',
    ],
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Exclusive Property Listings',
    description:
      'Access an invitation-worthy portfolio of architectural residences, private estates, and prime commercial assets curated for enduring distinction.',
    icon: 'KeyRound',
  },
  {
    number: '02',
    title: 'Personalized Property Guidance',
    description:
      'Every search and acquisition is shaped around your lifestyle, architectural preferences, and long-term vision through attentive one-on-one counsel.',
    icon: 'Compass',
  },
  {
    number: '03',
    title: 'Trusted Real Estate Solutions',
    description:
      'Built on transparency, discretion, and thorough market diligence, ensuring every transaction moves forward with clarity and confidence.',
    icon: 'ShieldCheck',
  },
  {
    number: '04',
    title: 'Premium Client Experience',
    description:
      'From private architectural viewings to seamless closing coordination, every detail is handled with composed professionalism and warmth.',
    icon: 'Gem',
  },
];

export const SERVICES = [
  {
    title: 'Luxury Property Sales',
    subtitle: 'Bespoke Representation',
    description:
      'Strategic positioning, discreet private-network outreach, and elevated presentation tailored to achieve exceptional outcomes for remarkable residences.',
    image: '/images/prop-villa.jpg',
  },
  {
    title: 'Property Buying Assistance',
    subtitle: 'Private Acquisition',
    description:
      'Dedicated buyer representation from tailored property discovery and architectural evaluation through negotiation and seamless handover.',
    image: '/images/prop-residence.jpg',
  },
  {
    title: 'Property Investment Consultation',
    subtitle: 'Long-Term Stewardship',
    description:
      'Thoughtful counsel on residential, villa, and commercial opportunities designed to align capital preservation with enduring asset quality.',
    image: '/images/prop-commercial.jpg',
  },
  {
    title: 'Property Marketing',
    subtitle: 'Editorial Storytelling',
    description:
      'Architectural photography, refined editorial narratives, and curated showcase campaigns crafted to command attention from qualified buyers.',
    image: '/images/gallery-interior.jpg',
  },
  {
    title: 'Real Estate Advisory',
    subtitle: 'Confidential Counsel',
    description:
      'Independent, client-first guidance supporting portfolio decisions, architectural repositioning, and bespoke real estate strategies.',
    image: '/images/service-advisory.jpg',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Twilight Reflection Pavilion',
    category: 'Luxury Villas',
    caption: 'Architectural limestone villa framed by still water at dusk.',
    image: '/images/hero-mansion.jpg',
    layout: 'md:col-span-7 md:row-span-2 aspect-[16/11] md:aspect-auto md:h-[540px]',
  },
  {
    id: 'gal-2',
    title: 'Illuminated Timber Gallery',
    category: 'Elegant Interiors',
    caption: 'Warm vertical cedar screening revealing a sculpted interior stair at dusk.',
    image: '/images/gallery-interior.jpg',
    layout: 'md:col-span-5 aspect-[4/5] md:h-[310px]',
  },
  {
    id: 'gal-3',
    title: 'Skyline Penthouse Salon',
    category: 'Premium Apartments',
    caption: 'Floor-to-ceiling bronze glazing overlooking the evening horizon.',
    image: '/images/prop-penthouse.jpg',
    layout: 'md:col-span-5 aspect-[4/3] md:h-[214px]',
  },
  {
    id: 'gal-4',
    title: 'Colonnade Courtyard',
    category: 'Modern Architecture',
    caption: 'Warm stone arches and calm reflections in late afternoon shade.',
    image: '/images/about-architecture.jpg',
    layout: 'md:col-span-4 aspect-[4/5] md:h-[360px]',
  },
  {
    id: 'gal-5',
    title: 'Stepping-Stone Garden Facade',
    category: 'Beautiful Landscapes',
    caption: 'Architectural stone walkway framed by manicured lawns and warm timber cladding.',
    image: '/images/gallery-landscape.jpg',
    layout: 'md:col-span-8 aspect-[16/10] md:h-[360px]',
  },
];

export const TESTIMONIAL_PLACEHOLDERS = [
  {
    id: 't-1',
    quote:
      'Client testimonial placeholder — share verified feedback from a private residence buyer highlighting JD Lavish Properties’ attentive guidance, discretion, and architectural insight.',
    author: 'Client Name Placeholder',
    role: 'Private Residence Acquisition',
  },
  {
    id: 't-2',
    quote:
      'Client testimonial placeholder — add a genuine seller perspective detailing the elevated marketing presentation, thoughtful communication, and seamless closing experience.',
    author: 'Client Name Placeholder',
    role: 'Luxury Villa Representation',
  },
  {
    id: 't-3',
    quote:
      'Client testimonial placeholder — highlight an investor or advisory client experience reflecting JD Lavish Properties’ professionalism and long-term property counsel.',
    author: 'Client Name Placeholder',
    role: 'Real Estate Advisory Client',
  },
];
