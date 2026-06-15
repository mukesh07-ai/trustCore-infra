import { Project } from '../types/project';

export const mockProjects: Project[] = [
  {
    id: "1",
    slug: "gaur-city-centre",
    name: "Gaur City Centre",
    developer: "Gaur",
    type: "commercial",
    subTypes: ["Retail Shop", "Office Space", "Food Court"],
    location: "Sector 4, Greater Noida West",
    area: "Greater Noida West",
    city: "Noida",
    price: {
      min: 2500000,
      currency: "INR",
      label: "₹25 Lakh*"
    },
    status: "Completed",
    rera: "UPRERAPRJ4781",
    possession: "Ready to Move",
    totalUnits: 1200,
    landArea: "5.5 Acres",
    coverImage: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1554469384-e58fac16e23a?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=1200&auto=format&fit=crop"
    ],
    highlights: [
      "Located at bustling Gaur Chowk with high footfall",
      "Directly connected to proposed Metro Station",
      "Multi-level parking space for over 1500 cars",
      "Low maintenance high-street retail layout"
    ],
    amenities: [
      "24x7 Power Backup",
      "Centralized Air Conditioning",
      "High-speed Escalators & Lifts",
      "Advanced Fire Fighting System",
      "Manned Security & CCTV Surveillance"
    ],
    description: "Gaur City Centre is a premium commercial project located at the entrance of Gaur City, Greater Noida West. It offers high-street retail shops, modern office spaces, and a vibrant food court, making it a lucrative investment choice with guaranteed high footfalls.",
    metaTitle: "Gaur City Centre Noida | Commercial Shops & Retail Noida Extension",
    metaDescription: "Invest in commercial retail shops and office spaces at Gaur City Centre Noida Extension. RERA verified high-street retail starting from ₹25 Lakhs.",
    featured: true,
    isHot: true,
    isNew: false,
    createdAt: "2025-06-15T00:00:00Z",
    updatedAt: "2025-06-15T00:00:00Z"
  },
  {
    id: "2",
    slug: "bhutani-astrathum",
    name: "Bhutani Astrathum",
    developer: "Bhutani",
    type: "commercial",
    subTypes: ["Retail Shop", "Office Space", "Premium Suites"],
    location: "Techzone 7, Greater Noida West",
    area: "Greater Noida West",
    city: "Noida",
    price: {
      min: 3500000,
      currency: "INR",
      label: "₹35 Lakh*"
    },
    status: "New Launch",
    rera: "UPRERAPRJ883921",
    possession: "December 2028",
    totalUnits: 850,
    landArea: "4.2 Acres",
    coverImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1200&auto=format&fit=crop"
    ],
    highlights: [
      "Ultra-modern architectural marvel by Bhutani Group",
      "Assured rental return schemes available",
      "Located in the hub of IT and corporate parks",
      "Unique double-height high street retail frontages"
    ],
    amenities: [
      "World-class Business Center",
      "High-speed Wi-Fi Zones",
      "Double Height Entrance Lobby",
      "Integrated Smart Building Systems",
      "Infinity Edge Rooftop Swimming Pool"
    ],
    description: "Bhutani Astrathum is a state-of-the-art corporate landmark designed to elevate business practices. Located in Noida's expanding Techzone 7, this project offers high-end office suites, boutique retail storefronts, and elite dining terraces.",
    metaTitle: "Bhutani Astrathum Noida | Premium Offices & Shops Techzone 7",
    metaDescription: "Explore Bhutani Astrathum in Techzone 7, Greater Noida West. Luxury commercial properties with modern amenities starting from ₹35 Lakh.",
    featured: true,
    isHot: false,
    isNew: true,
    createdAt: "2025-06-15T00:00:00Z",
    updatedAt: "2025-06-15T00:00:00Z"
  },
  {
    id: "3",
    slug: "nirala-estate-phase-2",
    name: "Nirala Estate Phase 2",
    developer: "Nirala",
    type: "residential",
    subTypes: ["2BHK Flat", "3BHK Flat"],
    location: "Sector 2, Greater Noida West",
    area: "Noida Extension",
    city: "Noida",
    price: {
      min: 4500000,
      max: 8500000,
      currency: "INR",
      label: "₹45 Lakh - ₹85 Lakh*"
    },
    status: "Ready to Move",
    rera: "UPRERAPRJ10182",
    possession: "Ready to Move",
    totalUnits: 980,
    landArea: "10.0 Acres",
    coverImage: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop"
    ],
    highlights: [
      "Ready to Move - No GST on booking",
      "Beautiful landscaped gardens and 80% open spaces",
      "Near leading schools and multi-speciality hospitals",
      "Modern clubhouse with elite health features"
    ],
    amenities: [
      "Fully Equipped Gymnasium",
      "Large Swimming Pool & Kids Pool",
      "Jogging Track & Tennis Court",
      "24x7 Water & Security Services",
      "Ample Underground Parking Space"
    ],
    description: "Nirala Estate Phase 2 is an oasis of calm and luxury in the heart of Greater Noida West. Tailor-made for families seeking premium living with rich natural ventilation and spaces, Phase 2 features ready-to-move-in luxury 2 & 3 BHK apartments.",
    metaTitle: "Nirala Estate Phase 2 Noida Extension | Ready to Move Flats",
    metaDescription: "Ready to move 2BHK and 3BHK luxury apartments at Nirala Estate Phase 2, Noida Extension. Zero GST, RERA registered project.",
    featured: true,
    isHot: true,
    isNew: false,
    createdAt: "2025-06-15T00:00:00Z",
    updatedAt: "2025-06-15T00:00:00Z"
  },
  {
    id: "4",
    slug: "m3m-broadway",
    name: "M3M Broadway",
    developer: "M3M",
    type: "commercial",
    subTypes: ["Retail Shop", "Office Space", "Studio Apartment", "Multiplex"],
    location: "Sector 18, Noida",
    area: "Noida Sector 18",
    city: "Noida",
    price: {
      min: 5000000,
      currency: "INR",
      label: "₹50 Lakh*"
    },
    status: "Ongoing",
    rera: "UPRERAPRJ552912",
    possession: "December 2026",
    totalUnits: 720,
    landArea: "7.8 Acres",
    coverImage: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1448630360428-6547212b6f40?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop"
    ],
    highlights: [
      "Located in the prime business corridor of Noida Sector 18",
      "Designed with European high-street shopping concept",
      "Double height retail shops with front-row visibility",
      "Large anchors, 10-screen multiplex, and food courts"
    ],
    amenities: [
      "24x7 Multi-tier Security Check",
      "Centralized Climate Management",
      "Valet Parking & Car Wash Services",
      "Pedestrian-friendly Open Plazas",
      "Dedicated High-speed Cargo Elevators"
    ],
    description: "M3M Broadway sets a new benchmark in commercial spaces. Inspired by dynamic western high-streets, it houses a curated mix of shopping galleries, office towers, food courts, and entertainment zones in Noida Sector 18.",
    metaTitle: "M3M Broadway Noida Sector 18 | High-Street Retail & Offices",
    metaDescription: "Invest in premium retail shops and modern offices at M3M Broadway, Noida Sector 18. Enjoy pre-launch benefits and high footfall location.",
    featured: true,
    isHot: false,
    isNew: false,
    createdAt: "2025-06-15T00:00:00Z",
    updatedAt: "2025-06-15T00:00:00Z"
  }
];
