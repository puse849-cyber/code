export const products = [
  {
    name: "Aurora Smart Lamp",
    slug: "aurora-smart-lamp",
    brand: "Lumora",
    category: "Home",
    price: 89,
    originalPrice: 119,
    countInStock: 38,
    rating: 4.8,
    numReviews: 42,
    featured: true,
    tags: ["lighting", "smart home", "decor"],
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80"
    ],
    description: "A voice-ready ambient lamp with adaptive color scenes, sunrise wake mode, and energy-saving LEDs.",
    specs: [
      { label: "Connectivity", value: "Wi-Fi, Bluetooth" },
      { label: "Brightness", value: "900 lumens" }
    ]
  },
  {
    name: "Pulse Pro Headphones",
    slug: "pulse-pro-headphones",
    brand: "Sonicly",
    category: "Electronics",
    price: 179,
    originalPrice: 229,
    countInStock: 21,
    rating: 4.7,
    numReviews: 87,
    featured: true,
    tags: ["audio", "wireless", "travel"],
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80"
    ],
    description: "Noise-cancelling over-ear headphones with 40-hour battery life and studio-tuned sound.",
    specs: [
      { label: "Battery", value: "40 hours" },
      { label: "Charging", value: "USB-C fast charge" }
    ]
  },
  {
    name: "Nomad Weekender Duffel",
    slug: "nomad-weekender-duffel",
    brand: "Wayfarer",
    category: "Travel",
    price: 132,
    originalPrice: 158,
    countInStock: 17,
    rating: 4.6,
    numReviews: 34,
    featured: true,
    tags: ["bags", "travel", "water resistant"],
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80"
    ],
    description: "A water-resistant carryall with shoe garage, padded laptop sleeve, and recycled lining.",
    specs: [
      { label: "Capacity", value: "42L" },
      { label: "Material", value: "Recycled nylon" }
    ]
  },
  {
    name: "Terra Ceramic Dinner Set",
    slug: "terra-ceramic-dinner-set",
    brand: "Casa Field",
    category: "Kitchen",
    price: 118,
    originalPrice: 145,
    countInStock: 44,
    rating: 4.5,
    numReviews: 26,
    featured: false,
    tags: ["ceramic", "dining", "hosting"],
    images: [
      "https://images.unsplash.com/photo-1516918821253-e6f36c6ce9be?auto=format&fit=crop&w=900&q=80"
    ],
    description: "A 16-piece artisan dinner set with a satin glaze, dishwasher-safe finish, and organic edges.",
    specs: [
      { label: "Pieces", value: "16" },
      { label: "Care", value: "Dishwasher safe" }
    ]
  },
  {
    name: "FlowFit Yoga Mat",
    slug: "flowfit-yoga-mat",
    brand: "VitaForm",
    category: "Fitness",
    price: 64,
    originalPrice: 78,
    countInStock: 55,
    rating: 4.9,
    numReviews: 103,
    featured: true,
    tags: ["fitness", "wellness", "non-slip"],
    images: [
      "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?auto=format&fit=crop&w=900&q=80"
    ],
    description: "A cushioned non-slip yoga mat made with natural rubber and alignment guides for home practice.",
    specs: [
      { label: "Thickness", value: "5mm" },
      { label: "Weight", value: "2.8kg" }
    ]
  },
  {
    name: "BrewCraft Pour Over Kit",
    slug: "brewcraft-pour-over-kit",
    brand: "Bean & Co",
    category: "Kitchen",
    price: 74,
    originalPrice: 95,
    countInStock: 29,
    rating: 4.7,
    numReviews: 58,
    featured: false,
    tags: ["coffee", "barista", "morning"],
    images: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80"
    ],
    description: "Everything needed for clean, balanced pour-over coffee: dripper, server, filters, and scoop.",
    specs: [
      { label: "Server", value: "600ml glass" },
      { label: "Includes", value: "100 filters" }
    ]
  },
  {
    name: "Orbit Desk Organizer",
    slug: "orbit-desk-organizer",
    brand: "Northline",
    category: "Office",
    price: 48,
    originalPrice: 62,
    countInStock: 63,
    rating: 4.4,
    numReviews: 19,
    featured: false,
    tags: ["office", "workspace", "minimal"],
    images: [
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"
    ],
    description: "A modular organizer with magnetic trays, cable routing, and a premium powder-coated finish.",
    specs: [
      { label: "Modules", value: "5" },
      { label: "Finish", value: "Matte graphite" }
    ]
  },
  {
    name: "Nimbus Rain Jacket",
    slug: "nimbus-rain-jacket",
    brand: "Summit Standard",
    category: "Fashion",
    price: 156,
    originalPrice: 188,
    countInStock: 24,
    rating: 4.6,
    numReviews: 41,
    featured: true,
    tags: ["outerwear", "waterproof", "commute"],
    images: [
      "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=900&q=80"
    ],
    description: "A breathable waterproof shell with sealed seams, recycled ripstop fabric, and packable hood.",
    specs: [
      { label: "Waterproof", value: "20K rating" },
      { label: "Fit", value: "Regular" }
    ]
  }
];

export const reviews = [
  { rating: 5, comment: "Beautiful quality and fast delivery. It feels premium out of the box." },
  { rating: 4, comment: "Works exactly as described and the design is excellent." },
  { rating: 5, comment: "Exceeded expectations. I would definitely recommend it." }
];
