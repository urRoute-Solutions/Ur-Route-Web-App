export interface LuxuryRouteStay {
  id: number;
  name: string;
  from: string;
  to: string;
  area: string;
  busPrice: number;
  stayPrice: number;
  rating: string;
  reviewsCount: number;
  busesCount: string;
  photo: string;
  interiorThumbs: string[];
  operatorName: string;
  operatorAvatar: string;
  duration: string;
  busType: string;
  description: string;
  badge?: string;
  amenities: {
    icon: string;
    label: string;
  }[];
}

export const LUXURY_ROUTES_STAYS: LuxuryRouteStay[] = [
  {
    id: 1,
    name: "Chennai to Coimbatore",
    from: "Chennai",
    to: "Coimbatore",
    area: "Isha & Western Ghats Foothills",
    busPrice: 499,
    stayPrice: 1300,
    rating: "4.9",
    reviewsCount: 342,
    busesCount: "35+ Buses",
    photo: "/route-coimbatore-isha.webp",
    interiorThumbs: [
      "/isha.jpg",
      "/urroute-bus.png",
      "/why-trusted-operators.png"
    ],
    operatorName: "KPN Royal Star",
    operatorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    duration: "6h 30m",
    busType: "Volvo Multi-Axle B11R Luxury Sleeper",
    description:
      "Direct luxury sleeper connectivity connecting Chennai's central hubs to Coimbatore's Gandhipuram & Isha foothills. Reclining berths, individual USB charging, clean linen, and complimentary refreshments.",
    badge: "Top Rated Corridor",
    amenities: [
      { icon: "wifi", label: "High-Speed Wi-Fi" },
      { icon: "bed", label: "AC Ergonomic Sleeper" },
      { icon: "plug", label: "Personal Charging" },
      { icon: "shield", label: "Superhost Operator" },
      { icon: "map-pin", label: "Live GPS Tracking" },
      { icon: "coffee", label: "Snack & Mineral Water" },
    ],
  },
  {
    id: 2,
    name: "Bangalore to Mysore",
    from: "Bangalore",
    to: "Mysore",
    area: "Palace Corridor & Expressway",
    busPrice: 299,
    stayPrice: 1200,
    rating: "4.8",
    reviewsCount: 298,
    busesCount: "48+ Buses",
    photo: "/route-mysore-palace.webp",
    interiorThumbs: [
      "/mysuru palace.jpeg",
      "/urroute-bus.png",
      "/why-journey-ladder.png"
    ],
    operatorName: "SRS Heritage Coaches",
    operatorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    duration: "3h 00m",
    busType: "Mercedes-Benz Super Coach (2+1)",
    description:
      "Rapid expressway transit between Bengaluru and Mysuru with zero toll stop delays. Features plush individual leather seats, clean cabin air filtration, and punctual drop-offs.",
    badge: "Expressway Express",
    amenities: [
      { icon: "wifi", label: "Complimentary Wi-Fi" },
      { icon: "tv", label: "Personal Media Screen" },
      { icon: "coffee", label: "Coffee & Beverage" },
      { icon: "shield", label: "Verified Top Operator" },
      { icon: "map-pin", label: "Express Highway Lane" },
      { icon: "clock", label: "Zero-Delay Guarantee" },
    ],
  },
  {
    id: 3,
    name: "Madurai to Trichy",
    from: "Madurai",
    to: "Trichy",
    area: "Meenakshi Amman to Rockfort",
    busPrice: 349,
    stayPrice: 850,
    rating: "4.9",
    reviewsCount: 185,
    busesCount: "26+ Buses",
    photo: "/city-trichy-rockfort.webp",
    interiorThumbs: [
      "/madurai.jpg",
      "/urroute-bus.png",
      "/why-exclusive-discounts.png"
    ],
    operatorName: "Parveen Golden Express",
    operatorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    duration: "2h 30m",
    busType: "Scania Metrolink HD Sleeper",
    description:
      "Historic cultural route linking the temple towers of Madurai with the fortress of Tiruchirappalli. Fast 4-lane highway transit with sanitized sleeping berths.",
    badge: "Heritage Trail",
    amenities: [
      { icon: "wifi", label: "High-Speed Wi-Fi" },
      { icon: "bed", label: "Sanitized Clean Linen" },
      { icon: "shield", label: "Safe Night Cruising" },
      { icon: "plug", label: "240V Multi-Plug" },
      { icon: "map-pin", label: "Temple City Direct" },
      { icon: "headphones", label: "24/7 Route Assist" },
    ],
  },
  {
    id: 4,
    name: "Salem to Chennai",
    from: "Salem",
    to: "Chennai",
    area: "Yercaud Gateway & Industrial Highway",
    busPrice: 399,
    stayPrice: 950,
    rating: "4.8",
    reviewsCount: 172,
    busesCount: "30+ Buses",
    photo: "/city-chennai-central.webp",
    interiorThumbs: [
      "/salem.jpg",
      "/urroute-bus.png",
      "/why-custom-offers.png"
    ],
    operatorName: "IntrCity SmartBus",
    operatorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
    duration: "4h 45m",
    busType: "BharatBenz Air-Suspension Executive",
    description:
      "Smooth overnight & day voyages connecting Salem junction and Yercaud foothills to Chennai CMBT & Tambaram. Features air purification and onboard luggage tracking.",
    badge: "Popular Route",
    amenities: [
      { icon: "wind", label: "HEPA Air Filter" },
      { icon: "bed", label: "Plush Recliner" },
      { icon: "plug", label: "Fast USB-C Charger" },
      { icon: "shield", label: "GPS Speed Limiter" },
      { icon: "clock", label: "Punctual Boarding" },
      { icon: "coffee", label: "Complimentary Snack" },
    ],
  },
  {
    id: 5,
    name: "Bangalore to Chennai",
    from: "Bangalore",
    to: "Chennai",
    area: "Silicon City to Coastal Gateway",
    busPrice: 420,
    stayPrice: 1400,
    rating: "4.8",
    reviewsCount: 420,
    busesCount: "55+ Buses",
    photo: "/city-chennai-marina.webp",
    interiorThumbs: [
      "/urroute-bus.png",
      "/why-trusted-operators.png",
      "/why-journey-ladder.png"
    ],
    operatorName: "ABT Xpress Luxury",
    operatorAvatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&q=80",
    duration: "5h 15m",
    busType: "Volvo Multi-Axle Sleep & Work Class",
    description:
      "The premier tech corridor connecting Bangalore and Chennai. High frequency hourly departures with ergonomic berths, high-speed Wi-Fi, and priority boarding lounges.",
    badge: "High Frequency",
    amenities: [
      { icon: "wifi", label: "Satellite Starlink Wi-Fi" },
      { icon: "plug", label: "Laptop Work Station" },
      { icon: "bed", label: "Wide Sleeper Berth" },
      { icon: "shield", label: "Executive Lounge Access" },
      { icon: "coffee", label: "Gourmet Breakfast Kit" },
      { icon: "map-pin", label: "Direct Tech Park Stops" },
    ],
  },
  {
    id: 6,
    name: "Chennai to Madurai",
    from: "Chennai",
    to: "Madurai",
    area: "Capital to Cultural Heartland",
    busPrice: 450,
    stayPrice: 900,
    rating: "4.9",
    reviewsCount: 310,
    busesCount: "38+ Buses",
    photo: "/madurai.jpg",
    interiorThumbs: [
      "/route-madurai-meenakshi.webp",
      "/urroute-bus.png",
      "/why-journey-ladder.png"
    ],
    operatorName: "Kallada Travels G4",
    operatorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    duration: "7h 00m",
    busType: "Volvo 9600 Multi-Axle Sleeper",
    description:
      "Smooth overnight cruising along NH45 with dedicated stopovers. Experience silent cabin dampening, premium berths, and wake up refreshed in the temple city.",
    badge: "Overnight Sleeper",
    amenities: [
      { icon: "bed", label: "Full Flat 180° Sleeper" },
      { icon: "wifi", label: "Free Wi-Fi" },
      { icon: "shield", label: "CCTV & Security" },
      { icon: "plug", label: "Fast Charging" },
      { icon: "coffee", label: "Water & Snack Pack" },
      { icon: "clock", label: "On-Time Arrival" },
    ],
  },
  {
    id: 7,
    name: "Coimbatore to Bangalore",
    from: "Coimbatore",
    to: "Bangalore",
    area: "Manchester of South to IT Hub",
    busPrice: 550,
    stayPrice: 1350,
    rating: "4.8",
    reviewsCount: 280,
    busesCount: "42+ Buses",
    photo: "/city-bangalore-vidhana.webp",
    interiorThumbs: [
      "/route-coimbatore-isha.webp",
      "/why-trusted-operators.png",
      "/hero-bg.png"
    ],
    operatorName: "Rathi Meena Speed",
    operatorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    duration: "6h 45m",
    busType: "Scania HD AC Multi-Axle",
    description:
      "Reliable connectivity from Gandhipuram & Singanallur direct to Electronic City & Majestic. Designed for business executives and leisure travelers.",
    badge: "Business Choice",
    amenities: [
      { icon: "wifi", label: "Fast Wi-Fi" },
      { icon: "plug", label: "Multi-Pin Plug" },
      { icon: "bed", label: "Spacious Berth" },
      { icon: "shield", label: "Double Driver Safety" },
      { icon: "coffee", label: "Refreshments" },
      { icon: "map-pin", label: "Express Drop-off" },
    ],
  },
  {
    id: 8,
    name: "Chennai to Pondicherry",
    from: "Chennai",
    to: "Pondicherry",
    area: "East Coast Road Scenic Highway",
    busPrice: 250,
    stayPrice: 1100,
    rating: "4.9",
    reviewsCount: 195,
    busesCount: "28+ Buses",
    photo: "/city-pondicherry-promenade.webp",
    interiorThumbs: [
      "/hero-bg.png",
      "/urroute-bus.png",
      "/why-custom-offers.png"
    ],
    operatorName: "GreenLine Coastal Express",
    operatorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    duration: "2h 45m",
    busType: "Electric Intercity Volvo Luxury",
    description:
      "Coastal highway cruise alongside the Bay of Bengal into the French Quarter. Smooth, silent zero-emission electric buses with panoramic windows.",
    badge: "Coastal Scenic",
    amenities: [
      { icon: "zap", label: "Electric Silent Ride" },
      { icon: "wifi", label: "High-Speed Wi-Fi" },
      { icon: "coffee", label: "Coffee on Board" },
      { icon: "shield", label: "Eco-Certified" },
      { icon: "map-pin", label: "Promenade Direct" },
      { icon: "clock", label: "Punctual" },
    ],
  },
  {
    id: 9,
    name: "Salem to Bangalore",
    from: "Salem",
    to: "Bangalore",
    area: "Hosur Corridor to Electronic City",
    busPrice: 320,
    stayPrice: 1150,
    rating: "4.8",
    reviewsCount: 160,
    busesCount: "34+ Buses",
    photo: "/city-salem-yercaud.webp",
    interiorThumbs: [
      "/route-salem-yercaud.png",
      "/urroute-bus.png",
      "/why-journey-ladder.png"
    ],
    operatorName: "Alhind Travels Deluxe",
    operatorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    duration: "3h 30m",
    busType: "Volvo B9R Luxury Coach",
    description:
      "Direct 4-lane expressway connection linking Salem New Bus Stand to Bangalore via Hosur. Highly punctual with comfortable semi-sleeper and sleeper options.",
    badge: "Express Transit",
    amenities: [
      { icon: "wifi", label: "Free Wi-Fi" },
      { icon: "bed", label: "Cushioned Recliner" },
      { icon: "plug", label: "USB Port" },
      { icon: "shield", label: "Verified Crew" },
      { icon: "clock", label: "Fast Route" },
      { icon: "coffee", label: "Bottled Water" },
    ],
  },
  {
    id: 10,
    name: "Trichy to Chennai",
    from: "Trichy",
    to: "Chennai",
    area: "Cauvery Delta to Metropolitan Gateway",
    busPrice: 380,
    stayPrice: 1000,
    rating: "4.9",
    reviewsCount: 220,
    busesCount: "36+ Buses",
    photo: "/city-chennai-central.webp",
    interiorThumbs: [
      "/madurai.jpg",
      "/urroute-bus.png",
      "/why-exclusive-discounts.png"
    ],
    operatorName: "SRM Transports Gold",
    operatorAvatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&q=80",
    duration: "5h 00m",
    busType: "Mercedes Multi-Axle Premium Sleeper",
    description:
      "Rapid transit connecting Central Bus Stand in Trichy to Chennai CMBT & Tambaram. Features smooth air-suspension and certified night drivers.",
    badge: "Delta Express",
    amenities: [
      { icon: "bed", label: "Plush Sleeper Berth" },
      { icon: "wifi", label: "Complimentary Wi-Fi" },
      { icon: "shield", label: "GPS Tracked Fleet" },
      { icon: "plug", label: "Power Socket" },
      { icon: "coffee", label: "Beverage Service" },
      { icon: "clock", label: "Guaranteed Departure" },
    ],
  },
];

export const HERO_SLIDES = [
  {
    tagline: "EXPLORE SOUTH INDIA · SIGNATURE CORRIDOR",
    titlePrimary: "Velliangiri Foothills",
    titleAccent: "& Spiritual Trails",
    heading: "Velliangiri Foothills & Spiritual Trails",
    subheading: "Discover serene temple trails, mist-covered Western Ghats, and luxury sleeper coaches engineered for peaceful voyages.",
    landmark: "Coimbatore · Isha Sanctuary",
    bgImage: "/route-coimbatore-isha.webp",
    thumb: "/route-coimbatore-isha.webp",
    origin: "Chennai",
    destination: "Coimbatore",
    startingFare: "₹499",
  },
  {
    tagline: "EXPERIENCE ROYAL HERITAGE · EXPRESSWAY",
    titlePrimary: "Majesty of Mysore",
    titleAccent: "& Palace Grandeur",
    heading: "Majesty of Mysore & Palace Grandeur",
    subheading: "Unwind along royal illuminated corridors and sandalwood courtyards with seamless 10-lane expressway luxury coaches.",
    landmark: "Mysore · Royal Palace",
    bgImage: "/route-mysore-palace.webp",
    thumb: "/route-mysore-palace.webp",
    origin: "Bangalore",
    destination: "Mysore",
    startingFare: "₹299",
  },
  {
    tagline: "TIMELESS TEMPLE ARCHITECTURE · HERITAGE",
    titlePrimary: "Sacred South Trails",
    titleAccent: "& Ancient Citadel",
    heading: "Sacred South Trails & Ancient Citadel",
    subheading: "Immerse in sculpted Dravidian architecture and vibrant cultural tapestries on safe, punctual overnight luxury fleets.",
    landmark: "Madurai · Meenakshi Temple",
    bgImage: "/route-madurai-meenakshi.webp",
    thumb: "/route-madurai-meenakshi.webp",
    origin: "Madurai",
    destination: "Trichy",
    startingFare: "₹349",
  },
];
