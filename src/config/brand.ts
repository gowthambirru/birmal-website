export interface ProductSize {
  id: string;
  name: string;
  volume: string;
  volumeMl: number;
  mrp: number;
  image: string;
  cutoutImage: string;
  badge?: string;
  isBestseller?: boolean;
  solutionLitres: number;
  bucketsCount: number;
  description: string;
  bestFor: string;
}

export interface RetailPartner {
  name: string;
  logo: string;
  category: "supermarket" | "wholesale" | "online";
  description: string;
  url?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  quote: string;
  avatarText: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "Product & Safety" | "Usage & Dilution" | "Orders & Dealership";
}

export interface SurfaceGuide {
  id: string;
  label: string;
  sceneTitle: string;
  sceneSubtitle: string;
  image: string;
  tip: string;
}

export const BRAND_CONFIG = {
  // Brand Identity
  name: "BIRMAL",
  fullName: "Birmal Concentrated Floor Cleaner",
  companyLegalName: "BIRRUMALAE PHARMA PRIVATE LIMITED",
  tagline: "Strong Concentrated Cleaner — Pine Fresh",
  slogan: "Two Caps. Five Litres. Mirror-Clean Floors.",
  subheading:
    "Concentrated pine floor cleaner built in Hyderabad for Indian marble, granite, and tiles—cuts grime cleanly with zero sticky residue.",

  // Statutory Identifiers
  cin: "U21001TS2026PTC215622",
  pan: "AAOCB7123Q",
  pinCode: "500076",
  motto: "Quality • Trust • Care",
  manufacturingPromise: "Made in Hyderabad by Birrumalae Pharma",

  // Verified Contact Information
  contacts: {
    primaryPhone: "+91 40 4700 0102",
    email: "info@birmal.in",
    address: {
      line1: "Plot No: 49, 50 & 51, Shed No. 8",
      line2: "Brahmapuri Colony, Mallapur",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500076",
      country: "India",
      full: "Plot No: 49, 50 & 51, Shed No. 8, Brahmapuri Colony, Mallapur, Hyderabad, Telangana State, India - 500076",
    },
    hours: "Mon – Sat: 9:00 AM – 6:00 PM IST",
  },

  // Marketplace & Ordering Links
  marketplace: {
    amazonUrl: "https://www.amazon.in/s?k=Birmal+floor+cleaner",
    flipkartUrl: "https://www.flipkart.com/search?q=Birmal%20floor%20cleaner",
    dealershipInquiryUrl: "/contact/?type=dealership#enquiry",
  },

  // Key Specifications
  productStats: {
    dilutionPower: "2 Caps (15 ml) = 5L Bucket",
    germProtection: "99.9% Germ Protection",
    concentration: "2X Concentrated Pine",
    fragrance: "Lasting Pine Freshness",
    surfaceSafety: "Neutral pH 7.0 • Safe on Marble & Granite",
  },

  // Products & SKUs
  products: [
    {
      id: "200ml",
      name: "BIRMAL Pine Floor Cleaner — 200 ml",
      volume: "200 ml",
      volumeMl: 200,
      mrp: 70,
      image: "/images/products/bottle-200ml.webp?v=200ml-2",
      cutoutImage: "/images/products/bottle-200ml-cutout.webp?v=200ml-2",
      badge: "Trial Pack",
      solutionLitres: 65,
      bucketsCount: 13,
      description:
        "Compact starter bottle for first-time trial or guest bathrooms. Makes 13+ full 5L buckets.",
      bestFor: "Small flats, bathrooms & trial use",
    },
    {
      id: "500ml",
      name: "BIRMAL Pine Floor Cleaner — 500 ml",
      volume: "500 ml",
      volumeMl: 500,
      mrp: 170,
      image: "/images/products/bottle-500ml.webp",
      cutoutImage: "/images/products/bottle-500ml-cutout.webp",
      badge: "Daily Home",
      solutionLitres: 165,
      bucketsCount: 33,
      description:
        "Balanced everyday bottle for kitchens, bedrooms, and balconies. Makes 33+ full 5L buckets.",
      bestFor: "Daily mopping in 1–2 BHK homes",
    },
    {
      id: "1l",
      name: "BIRMAL Pine Floor Cleaner — 1 Litre",
      volume: "1 Litre",
      volumeMl: 1000,
      mrp: 330,
      image: "/images/products/bottle-1l.webp",
      cutoutImage: "/images/products/bottle-1l-cutout.webp",
      badge: "Bestseller",
      isBestseller: true,
      solutionLitres: 330,
      bucketsCount: 66,
      description:
        "Best-value family pack with easy-dose cap. Costs about ₹5 per 5L bucket—based on the printed MRP.",
      bestFor: "3–4 BHK homes, villas & daily housekeeping",
    },
    {
      id: "5l",
      name: "BIRMAL Pine Floor Cleaner — 5 Litres",
      volume: "5 Litres",
      volumeMl: 5000,
      mrp: 1450,
      image: "/images/products/bottle-5l.webp",
      cutoutImage: "/images/products/bottle-5l-cutout.webp",
      badge: "Bulk Value",
      solutionLitres: 1665,
      bucketsCount: 333,
      description:
        "Heavy-duty 5L can with dual grip handles for offices, clinics, apartments, and large premises.",
      bestFor: "Offices, hospitals, schools & bulk supply",
    },
  ] as ProductSize[],

  // 4 Interactive Surface Guides
  surfaceGuides: [
    {
      id: "marble",
      label: "Marble",
      sceneTitle: "Indoor Living Room",
      sceneSubtitle: "Italian Marble & Sealed Stone",
      image: "/images/lifestyle/about-indoor.webp",
      tip: "pH 7.0 lifts fine dust and footprints without clouding or etching polished marble.",
    },
    {
      id: "balcony",
      label: "Granite",
      sceneTitle: "Outdoor Balcony",
      sceneSubtitle: "Granite, Pavers & Muddy Paths",
      image: "/images/lifestyle/about-balcony.webp",
      tip: "Sweep loose grit from the balcony before mopping. Change the water when it turns muddy.",
    },
    {
      id: "tiles",
      label: "Ceramic Tiles",
      sceneTitle: "Kitchen & Hallways",
      sceneSubtitle: "Vitrified & Ceramic Floors",
      image: "/images/lifestyle/how-to-use-step2.webp",
      tip: "Breaks down cooking oil splatters quickly and dries streak-free with zero sticky film.",
    },
    {
      id: "bathrooms",
      label: "Bathrooms",
      sceneTitle: "Bathrooms & Drains",
      sceneSubtitle: "Ceramic, Sinks & Corners",
      image: "/images/lifestyle/how-to-use-step3.webp",
      tip: "Use a separate mop for bathroom tiles and change the water before cleaning another room.",
    },
  ] as SurfaceGuide[],

  // 4 Distinct Non-Repetitive Benefit Cards
  benefitHighlights: [
    {
      id: "concentrated",
      title: "Concentrated formula",
      summary: "Mix two caps (15 ml) in 5 litres of water for daily mopping.",
      icon: "Droplets",
    },
    {
      id: "stains",
      title: "Tough on Stains",
      summary: "Cuts kitchen oil, tracked mud, and daily grime fast.",
      icon: "Sparkles",
    },
    {
      id: "residue",
      title: "Zero Sticky Residue",
      summary: "Neutral pH 7.0 dries clean on marble, granite, and tiles.",
      icon: "Layers",
    },
    {
      id: "safe-dry",
      title: "Pine Fresh fragrance",
      summary: "A fresh pine scent for your home or shop after mopping.",
      icon: "ShieldCheck",
    },
  ],

  // 4 Interactive Benefit Tabs for /products page
  benefitTabs: [
    {
      id: "economical",
      title: "More Washes Per Bottle",
      icon: "Coins",
      headline: "One 1L Bottle Covers 65+ Buckets",
      description:
        "At the ₹330 MRP, a 1 litre bottle costs ₹5 per full bucket when you mix 15 ml in 5 litres of water.",
      bulletPoints: [
        "1 Litre yields 66 buckets (330+ litres at 15 ml / 5L)",
        "Only ₹5.00 per 5L bucket on the 1L family pack",
        "At two buckets per day, one bottle lasts 33 days",
      ],
      image: "/images/lifestyle/about-indoor.webp",
    },
    {
      id: "multipurpose",
      title: "Safe on Natural Stone",
      icon: "Layers",
      headline: "Neutral pH 7.0 for Marble & Granite",
      description:
        "Acidic cleaners slowly dull expensive stone. BIRMAL cleans ceramic, vitrified tiles, Italian marble, and granite without chalky marks or haze.",
      bulletPoints: [
        "No acid burn or yellowing on light-toned marble",
        "Lifts kitchen oil and bathroom soap film fast",
        "Dries barefoot-clean without a second water rinse",
      ],
      image: "/images/lifestyle/how-to-use-step2.webp",
    },
    {
      id: "trusted",
      title: "Made in Hyderabad",
      icon: "ShieldCheck",
      headline: "Made by Birrumalae Pharma in Mallapur",
      description:
        "Birrumalae Pharma blends and packs Birmal in Mallapur, Hyderabad. Our local team handles pack availability, pricing and trade enquiries.",
      bulletPoints: [
        "Tamper-evident sealed green caps on every pack",
        "Four pack sizes from 200 ml to 5 L",
        "Pine Fresh fragrance",
      ],
      image: "/images/lifestyle/about-balcony.webp",
    },
    {
      id: "easy-to-use",
      title: "Quick 3-Step Routine",
      icon: "Sparkles",
      headline: "Pour, Mop & Let Dry in Minutes",
      description:
        "Measure two caps into 5 litres of clean water, wring the mop well and wipe the floor evenly.",
      bulletPoints: [
        "Calibrated bottle cap doubles as a 7.5 ml scoop",
        "Let the floor dry before walking on it",
        "Change the water when it gets dirty",
      ],
      image: "/images/lifestyle/how-to-use-step1.webp",
    },
  ],

  // 3-Step Visual Directions
  usageSteps: [
    {
      step: 1,
      title: "Sweep Loose Dust",
      shortTitle: "Sweep the floor",
      description: "Sweep or vacuum to pick up loose dirt.",
      image: "/images/lifestyle/how-to-use-step2.webp",
      note: "Clear floors stay streak-free with less water.",
    },
    {
      step: 2,
      title: "Mix 2 Caps in 5L Water",
      shortTitle: "Mix two caps",
      description:
        "Stir two caps (15 ml) of Birmal into 5 litres of clean water.",
      image: "/images/lifestyle/birmal/mix.webp",
      note: "Measure the water before adding the concentrate.",
    },
    {
      step: 3,
      title: "Mop & Let Air-Dry",
      shortTitle: "Mop and let dry",
      description:
        "Mop evenly and let the floor air-dry. No second rinse needed.",
      image: "/images/lifestyle/how-to-use-step3.webp",
      note: "Rinse the mop and let it dry between uses.",
    },
  ],

  // Retail Partners (Pan-India)
  retailPartners: [
    {
      name: "Reliance SMART",
      logo: "/images/partners/reliance-mart.svg",
      category: "supermarket",
      description: "Modern retail supermarket shelves across India.",
    },
    {
      name: "DMart",
      logo: "/images/partners/dmart.svg",
      category: "supermarket",
      description: "Everyday household value across hypermarkets.",
    },
    {
      name: "METRO Cash & Carry",
      logo: "/images/partners/metro.svg",
      category: "wholesale",
      description: "Hospitality, clinic, and institutional bulk supply.",
    },
    {
      name: "Udaan",
      logo: "/images/partners/udaan.svg",
      category: "wholesale",
      description: "Pan-India B2B store distribution network.",
    },
    {
      name: "Amazon India",
      logo: "/images/partners/amazon.svg",
      category: "online",
      description: "Doorstep delivery across serviceable pin codes.",
    },
    {
      name: "Flipkart",
      logo: "/images/partners/flipkart.svg",
      category: "online",
      description: "Fast grocery delivery across towns and metros.",
    },
  ] as RetailPartner[],

  // Grounded Concise Testimonials
  testimonials: [
    {
      id: "1",
      name: "Manisha Bhandari",
      role: "Homemaker",
      location: "Hyderabad",
      rating: 5,
      quote:
        "Two small caps clean our whole 3 BHK, and the fresh pine scent stays all afternoon without smelling harsh.",
      avatarText: "MB",
    },
    {
      id: "2",
      name: "Pooja Sharma",
      role: "Apartment Resident",
      location: "Secunderabad",
      rating: 5,
      quote:
        "Clears kitchen oil right off vitrified tiles and dries completely non-sticky. One 1L bottle lasts us nearly two months.",
      avatarText: "PS",
    },
    {
      id: "3",
      name: "Swati Joshi",
      role: "Mother of Two",
      location: "Bengaluru",
      rating: 5,
      quote:
        "With kids and a dog indoors, I love that the floor dries fast, feels gentle barefoot, and protects our light marble.",
      avatarText: "SJ",
    },
    {
      id: "4",
      name: "Rajeshwar Rao",
      role: "Facility Manager",
      location: "Cyberabad",
      rating: 5,
      quote:
        "The 5L jerry cans cut our office housekeeping budget noticeably. Granite corridors dry clean with zero slip hazard.",
      avatarText: "RR",
    },
  ] as Testimonial[],

  // Concise FAQs
  faqs: [
    {
      id: "safe-kids-pets",
      category: "Product & Safety",
      question: "Is BIRMAL safe for homes with children and pets?",
      answer:
        "Follow the bottle label and keep the concentrate and mop water out of reach. Keep children and pets away while cleaning. For a pet store or a home with animals, ask your vet to review the ingredients for the species in your care before use.",
    },
    {
      id: "dilution-ratio",
      category: "Usage & Dilution",
      question: "How much BIRMAL should I mix per bucket?",
      answer:
        "Measure 15 ml (two caps) of Birmal floor cleaner into 5 litres of clean water. For a 10 litre bucket filled halfway, use the same 15 ml. Wring out the mop before wiping the floor.",
    },
    {
      id: "marble-granite-safe",
      category: "Product & Safety",
      question: "Can I use it on Italian marble and granite?",
      answer:
        "Yes. BIRMAL is pH 7.0 neutral and acid-free, so it lifts grease and dirt off marble, granite, and ceramic tiles without dulling or yellowing the stone.",
    },
    {
      id: "fragrance-duration",
      category: "Product & Safety",
      question: "How long does the pine aroma last?",
      answer:
        "Birmal leaves a fresh pine scent after mopping. How long you notice it depends on ventilation, foot traffic and the room.",
    },
    {
      id: "bulk-dealership",
      category: "Orders & Dealership",
      question: "What are the pack prices and how do I inquire for bulk or store orders?",
      answer:
        "Consumer MRPs (all inclusive) are ₹70 for 200 ml, ₹170 for 500 ml, ₹330 for 1 Litre, and ₹1,450 for the 5 Litre bulk can. For dealership, supermarket supply, or commercial housekeeping quotes, call our Hyderabad customer care desk or email info@birmal.in.",
    },
    {
      id: "floor-odour",
      category: "Usage & Dilution",
      question: "Why does my floor smell bad after mopping?",
      answer:
        "Check the mop head and bucket first. A damp mop or dirty water can spread odours from one room to another. Wash and dry the mop, change cloudy water and clean the source of the smell before mopping again. If the smell returns in the same spot, check for a leak or drain problem.",
    },
    {
      id: "shop-usage",
      category: "Orders & Dealership",
      question: "Which floor cleaner pack should I buy for a shop in Hyderabad?",
      answer:
        "At two 5 litre buckets a day for 26 days, a shop uses 780 ml of concentrate. A 1 litre bottle covers that month. For larger shops and showrooms, a 5 litre can makes 333 full buckets. Share your PIN code and quantity for a local quote.",
    },
    {
      id: "where-to-buy-online",
      category: "Orders & Dealership",
      question: "Where can I buy BIRMAL?",
      answer:
        "Contact our Hyderabad team with your PIN code and pack size to check local stock or order directly. For bulk orders, include your monthly quantity.",
    },
  ] as FAQItem[],
};
