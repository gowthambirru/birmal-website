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

export interface RetailPriceRow {
  id: string;
  size: string;
  basicPrice: number;
  gstAmount: number;
  retailerLanding: number;
  mrp: number;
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
    primaryPhone: "+91 9912359793",
    whatsappNumber: "+91 9912359793",
    email: "info@birmal.in",
    corporateEmail: "birrumalaepharma@gmail.com",
    address: {
      line1: "Plot No: 49, 50 & 51, Shed No. 3",
      line2: "Bramahapuri Colony, Mallapur",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500076",
      country: "India",
      full: "Plot No: 49, 50 & 51, Shed No. 3, Bramahapuri Colony, Mallapur, Hyderabad, Telangana State, India - 500076",
    },
    hours: "Mon – Sat: 9:00 AM – 7:00 PM IST",
  },

  // Marketplace & Ordering Links
  marketplace: {
    amazonUrl: "https://www.amazon.in",
    flipkartUrl: "https://www.flipkart.com",
    whatsappOrderUrl:
      "https://wa.me/919912359793?text=Hi%2C%20I%20would%20like%20to%20order%20BIRMAL%20Floor%20Cleaner.",
    dealershipInquiryUrl: "/contact#dealership",
  },

  // Social Links
  social: {
    facebook: "https://facebook.com/birmalcleaner",
    instagram: "https://instagram.com/birmalcleaner",
    twitter: "https://twitter.com/birmalcleaner",
    linkedin: "https://linkedin.com/company/birrumalae-pharma",
    youtube: "https://youtube.com/@birmalcleaner",
  },

  // Key Specifications
  productStats: {
    dilutionPower: "2 Caps (15 ml) = 5L Bucket",
    germProtection: "99.9% Germ Protection",
    concentration: "2X Concentrated Pine",
    fragrance: "Lasting Pine Freshness",
    surfaceSafety: "Neutral pH 7.0 • Safe on Marble & Granite",
  },

  // Official Retailer Price List (w.e.f. 09-Nov-2026)
  retailPriceList: {
    effectiveDate: "09-Nov-2026",
    gstRate: "18%",
    retailerDiscount: "20% on MRP",
    termsNote:
      "Prices are GST inclusive (18% GST) and subject to revision without prior notice.",
    rows: [
      {
        id: "200ml",
        size: "200 ml",
        basicPrice: 47.46,
        gstAmount: 8.54,
        retailerLanding: 56.0,
        mrp: 70.0,
      },
      {
        id: "500ml",
        size: "500 ml",
        basicPrice: 115.25,
        gstAmount: 20.75,
        retailerLanding: 136.0,
        mrp: 170.0,
      },
      {
        id: "1l",
        size: "1 Litre",
        basicPrice: 223.73,
        gstAmount: 40.27,
        retailerLanding: 264.0,
        mrp: 330.0,
      },
    ] as RetailPriceRow[],
  },

  // Products & SKUs
  products: [
    {
      id: "200ml",
      name: "BIRMAL Pine Cleaner — 200 ml",
      volume: "200 ml",
      volumeMl: 200,
      mrp: 70,
      image: "/images/products/bottle-200ml.webp",
      cutoutImage: "/images/products/bottle-200ml-cutout.webp",
      badge: "Trial Pack",
      solutionLitres: 65,
      bucketsCount: 13,
      description:
        "Compact starter bottle for first-time trial or guest bathrooms. Makes 13+ full 5L buckets.",
      bestFor: "Small flats, bathrooms & trial use",
    },
    {
      id: "500ml",
      name: "BIRMAL Pine Cleaner — 500 ml",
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
      name: "BIRMAL Pine Cleaner — 1 Litre",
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
        "Best-value family pack with easy-dose cap. Costs about ₹5 per 5L bucket—less than half ordinary phenyl.",
      bestFor: "3–4 BHK homes, villas & daily housekeeping",
    },
    {
      id: "5l",
      name: "BIRMAL Pine Cleaner — 5 Litres",
      volume: "5 Litres",
      volumeMl: 5000,
      mrp: 1450,
      image: "/images/products/bottle-5l.webp",
      cutoutImage: "/images/products/bottle-5l-cutout.webp",
      badge: "Bulk Value",
      solutionLitres: 1650,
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
      tip: "Cuts monsoon mud and outdoor grit on rough granite—add a third cap for heavy dirt.",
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
      tip: "Use neat on tough drain corners for 10 minutes before rinsing to clear soap scum and odour.",
    },
  ] as SurfaceGuide[],

  // 4 Distinct Non-Repetitive Benefit Cards
  benefitHighlights: [
    {
      id: "concentrated",
      title: "2X Concentrated",
      summary: "Just 2 caps (15 ml) clean a full 5-litre bucket.",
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
      title: "Family & Pet Friendly",
      summary: "Safe for bare feet, kids, and pets once diluted and dry.",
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
        "Ordinary diluted phenyl finishes in days. BIRMAL packs pure pine concentrate—just 15 ml per 5L bucket runs ~₹5 per mop across a 1,500 sq.ft home.",
      bulletPoints: [
        "1 Litre yields 66 buckets (330+ litres at 15 ml / 5L)",
        "Only ₹5.00 per 5L bucket on the 1L family pack",
        "Less plastic thrown out and fewer monthly refills",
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
      title: "Hyderabad Pharma Standards",
      icon: "ShieldCheck",
      headline: "Made by Birrumalae Pharma in Mallapur",
      description:
        "Every batch is blended and sealed at our Mallapur facility for steady viscosity, reliable 99.9% germ protection, and clean pine odour control.",
      bulletPoints: [
        "Tamper-evident sealed green caps on every pack",
        "Safe once diluted and air-dried for families & pets",
        "Crisp pine oil scent keeps flies and damp odours away",
      ],
      image: "/images/lifestyle/about-balcony.webp",
    },
    {
      id: "easy-to-use",
      title: "Quick 3-Step Routine",
      icon: "Sparkles",
      headline: "Pour, Mop & Let Dry in Minutes",
      description:
        "Built for busy Indian mornings and commercial housekeeping teams. Measure two caps into half a bucket, wring well, and walk away.",
      bulletPoints: [
        "Calibrated bottle cap doubles as a 7.5 ml scoop",
        "Fast air-drying finish cuts slip risk indoors",
        "Works undiluted on drain traps and bathroom stains",
      ],
      image: "/images/lifestyle/how-to-use-step1.webp",
    },
  ],

  // 3-Step Visual Directions
  usageSteps: [
    {
      step: 1,
      title: "Sweep Loose Dust",
      shortTitle: "Sweep & Clear Dust",
      description:
        "Broom or vacuum loose dust first so mopping lifts grease and stains directly.",
      image: "/images/lifestyle/how-to-use-step2.webp",
      note: "Clear floors stay streak-free with less water.",
    },
    {
      step: 2,
      title: "Mix 2 Caps in 5L Water",
      shortTitle: "2 Caps (15 ml) in 5L Water",
      description:
        "Pour 2 caps (15 ml) of BIRMAL into a 5-litre bucket of clean water and stir lightly.",
      image: "/images/lifestyle/how-to-use-step1.webp",
      note: "Use 3 caps for greasy kitchens or muddy balconies.",
    },
    {
      step: 3,
      title: "Mop & Let Air-Dry",
      shortTitle: "Mop & Leave to Dry",
      description:
        "Wipe evenly across marble, granite, or tiles and let air-dry—no second rinse needed.",
      image: "/images/lifestyle/how-to-use-step3.webp",
      note: "For drains or stubborn tiles, apply undiluted for 10 min then rinse.",
    },
  ],

  // Retail Partners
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
      name: "Booker Wholesale",
      logo: "/images/partners/booker-wholesale.svg",
      category: "wholesale",
      description: "Cash-and-carry partner for kirana and bulk buyers.",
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
      name: "Patel Retail",
      logo: "/images/partners/patel-retail.svg",
      category: "supermarket",
      description: "Regional supermarkets stocking home care.",
    },
    {
      name: "Apna Bazar",
      logo: "/images/partners/apna-bazar.svg",
      category: "supermarket",
      description: "Trusted neighbourhood grocery partner.",
    },
    {
      name: "RK Bazar",
      logo: "/images/partners/rk-bazar.svg",
      category: "supermarket",
      description: "Local supermarket outlets for daily needs.",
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
        "Yes. Once diluted as directed (2 caps in 5 litres of water) and left to dry, floors are safe for bare feet, toddlers, and pets. Keep the sealed concentrate bottle out of children's reach.",
    },
    {
      id: "dilution-ratio",
      category: "Usage & Dilution",
      question: "How much BIRMAL should I mix per bucket?",
      answer:
        "Mix 2 full caps (15 ml) into a 5-litre bucket of water for everyday mopping—no second rinse needed. For stubborn bathroom spots or drain corners, apply undiluted for 10 minutes before rinsing.",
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
        "Natural distilled pine oil clears kitchen and damp monsoon odours cleanly and leaves rooms smelling fresh for 8–12 hours after mopping.",
    },
    {
      id: "bulk-dealership",
      category: "Orders & Dealership",
      question: "What are the MRPs and trade rates for shops?",
      answer:
        "GST-inclusive MRPs (w.e.f. 09-Nov-2026) are ₹70 (200 ml), ₹170 (500 ml), ₹330 (1 Litre), and ₹1,450 (5 Litres). Retailers receive 20% off MRP (₹56 / ₹136 / ₹264 landing, 18% GST inclusive). Call +91 9912359793 for distributor supply.",
    },
    {
      id: "where-to-buy-online",
      category: "Orders & Dealership",
      question: "Where can I buy BIRMAL?",
      answer:
        "Find BIRMAL at Reliance SMART, DMart, METRO, Booker, Udaan, Amazon, and Flipkart—or order directly via WhatsApp at +91 9912359793.",
    },
  ] as FAQItem[],
};
