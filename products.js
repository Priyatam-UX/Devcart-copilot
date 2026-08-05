const PRODUCTS = [
  {
    id: "prod-101",
    name: "AuraSound Max",
    category: "Electronics",
    price: 249.99,
    rating: 4.8,
    reviews: 245,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80",
    description: "Premium over-ear wireless headphones with advanced Hybrid Active Noise Cancelling, spatial audio, and an industry-leading 45-hour battery life. Designed for audiophiles seeking absolute silence and crystal-clear high fidelity sound.",
    specs: {
      "Brand": "AuraSound",
      "Type": "Over-Ear",
      "Battery Life": "Up to 45 Hours",
      "Connectivity": "Bluetooth 5.3, 3.5mm Aux",
      "Noise Cancelling": "Hybrid ANC (4 Mics)",
      "Water Resistance": "IPX4 Splashproof",
      "Weight": "260g"
    },
    features: [
      "Hybrid Active Noise Cancellation with Transparency Mode",
      "Custom-tuned 40mm Dynamic Drivers for deep bass and crisp highs",
      "Multipoint Connection to pair two devices simultaneously",
      "Fast charging (10 minutes of charge yields 5 hours of playback)"
    ],
    pros: [
      "Exceptional active noise cancellation",
      "Extremely comfortable memory foam earcups",
      "Rich sound profile with customizable EQ"
    ],
    cons: [
      "Slightly bulky carry case",
      "High price point"
    ]
  },
  {
    id: "prod-102",
    name: "EchoBuds Air",
    category: "Electronics",
    price: 129.99,
    rating: 4.5,
    reviews: 512,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&auto=format&fit=crop&q=80",
    description: "Ultra-lightweight true wireless earbuds that fit comfortably in any ear. Features Smart Ambient Aware, touch controls, and high-definition microphones, making it the perfect companion for daily commutes and workouts.",
    specs: {
      "Brand": "EchoSound",
      "Type": "True Wireless Earbuds",
      "Battery Life": "8 Hours (28 Hours with Case)",
      "Connectivity": "Bluetooth 5.2",
      "Noise Cancelling": "Environmental ANC",
      "Water Resistance": "IPX5 Water Resistant",
      "Weight": "5.4g per earbud"
    },
    features: [
      "Touch gesture controls for music and calls",
      "Dual-beamforming microphones for crystal-clear voice calls",
      "Pocket-sized wireless charging case",
      "Auto-pause when earbuds are removed"
    ],
    pros: [
      "Compact and highly portable",
      "Strong water and sweat resistance",
      "Affordable ANC option"
    ],
    cons: [
      "Bass can feel slightly muddy at high volumes",
      "No custom EQ app support"
    ]
  },
  {
    id: "prod-103",
    name: "VeloFit Pro",
    category: "Fitness & Wearables",
    price: 199.99,
    rating: 4.7,
    reviews: 318,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&auto=format&fit=crop&q=80",
    description: "A high-performance GPS smart fitness watch designed for multi-sport athletes. Features 24/7 heart rate monitoring, advanced sleep tracking, blood oxygen levels, and dynamic workout coaching, wrapped in a sleek, rugged titanium case.",
    specs: {
      "Brand": "VeloFit",
      "Type": "GPS Smartwatch",
      "Battery Life": "Up to 10 Days (Smartwatch Mode)",
      "Connectivity": "Bluetooth, ANT+, Wi-Fi",
      "Sensors": "GPS/GLONASS, Heart Rate, Pulse Ox, Altimeter",
      "Water Resistance": "5 ATM (Swimproof)",
      "Weight": "48g"
    },
    features: [
      "Multi-system satellite tracking (GPS, GLONASS, Galileo) for accurate routing",
      "Over 40 built-in sports modes including swimming, cycling, and yoga",
      "Stress tracking and body energy monitoring",
      "NFC contactless payment support"
    ],
    pros: [
      "Phenomenal battery life compared to smartwatches",
      "Highly accurate GPS tracking",
      "Durable titanium bezel"
    ],
    cons: [
      "Display is memory-in-pixel (efficient but not as bright as AMOLED)",
      "Limited third-party app ecosystem"
    ]
  },
  {
    id: "prod-104",
    name: "FitBand Elite",
    category: "Fitness & Wearables",
    price: 79.99,
    rating: 4.3,
    reviews: 820,
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&auto=format&fit=crop&q=80",
    description: "A sleek, minimalist fitness tracker that sits comfortably on your wrist. Tracks steps, distance, active minutes, and calories burned while sending smartphone notifications and reminders directly to a vibrant OLED screen.",
    specs: {
      "Brand": "VeloFit",
      "Type": "Fitness Band",
      "Battery Life": "Up to 7 Days",
      "Connectivity": "Bluetooth 5.0",
      "Sensors": "Heart Rate, 3-axis Accelerometer",
      "Water Resistance": "IP68 Water Resistant",
      "Weight": "22g"
    },
    features: [
      "Ultra-slim and featherlight design",
      "Vibrant color touchscreen with customizable watch faces",
      "Automatic sleep analysis and sleep score tracking",
      "Smart alarm wake-up feature"
    ],
    pros: [
      "Very lightweight and unobtrusive",
      "Very budget-friendly price point",
      "Decent battery life"
    ],
    cons: [
      "No built-in GPS (relies on connected phone GPS)",
      "Screen can be hard to read under direct bright sunlight"
    ]
  },
  {
    id: "prod-105",
    name: "FlexiSpine Ergonomic Chair",
    category: "Home & Office",
    price: 349.99,
    rating: 4.9,
    reviews: 188,
    image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500&auto=format&fit=crop&q=80",
    description: "Ergonomically designed office chair with breathable adaptive mesh, dynamic self-adjusting lumbar support, and fully adjustable 3D armrests. Perfect for long programming or gaming sessions, ensuring proper posture and fatigue reduction.",
    specs: {
      "Brand": "FlexiSpine",
      "Material": "Reinforced Nylon, High-Density Mesh",
      "Adjustments": "Tilt, Lumbar, Armrests, Headrest, Seat Depth",
      "Weight Capacity": "Up to 300 lbs",
      "Dimensions": "48\"H x 26\"W x 24\"D",
      "Warranty": "5-Year Manufacturer Warranty"
    },
    features: [
      "Auto-adjusting lumbar support system that shifts with your spine",
      "3D armrests adjusting in height, depth, and pivot angles",
      "Tilt-lock mechanism with tension controls up to 135 degrees",
      "Heavy-duty aluminum wheelbase with smooth-rolling PU caster wheels"
    ],
    pros: [
      "Incredibly supportive for lumbar/lower back pain sufferers",
      "Highly breathable mesh keeps you cool",
      "Robust, premium build quality"
    ],
    cons: [
      "Requires assembly (takes about 20-30 minutes)",
      "Headrest is comfortable but can feel loose to some users"
    ]
  },
  {
    id: "prod-106",
    name: "LumiGlow Ambient Light",
    category: "Home & Office",
    price: 89.99,
    rating: 4.6,
    reviews: 142,
    image: "https://images.unsplash.com/photo-1563089145-599997674d42?w=500&auto=format&fit=crop&q=80",
    description: "Smart RGBIC LED lightbars that project customizable ambient lighting onto your walls. Syncs with PC and TV audio, features 16 million colors, multiple preset scenes, and integrates seamlessly with Amazon Alexa, Google Assistant, and local apps.",
    specs: {
      "Brand": "LumiGlow",
      "Type": "RGBIC LED Lightbars",
      "Power Source": "12V Adapter (Included)",
      "Color Support": "16M Colors, Warm/Cool White",
      "Connectivity": "Wi-Fi 2.4GHz, Bluetooth",
      "Control Methods": "Voice, Mobile App, Physical Controller",
      "Length": "15.7\" per Lightbar"
    },
    features: [
      "Dynamic Audio Sync mode matches lighting to music, gaming, or movies",
      "Smart App Control with custom schedules and DIY color creator",
      "RGBIC technology displays multiple colors on one lightbar simultaneously",
      "Dual mounting options (vertical standing or stick-on backing)"
    ],
    pros: [
      "Beautiful color gradients and brightness levels",
      "Reacts seamlessly to room sound/music",
      "Easy app setup and smart home integration"
    ],
    cons: [
      "Requires a 2.4GHz Wi-Fi network (does not support 5GHz)",
      "Power cable is a bit short (5 feet)"
    ]
  },
  {
    id: "prod-107",
    name: "HydroFlask Nomad",
    category: "Fitness & Wearables",
    price: 49.99,
    rating: 4.4,
    reviews: 95,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&auto=format&fit=crop&q=80",
    description: "Double-walled vacuum-insulated smart water bottle made of food-grade stainless steel. Displays the current water temperature on an LED touch cap and sends subtle glowing reminders to keep you hydrated throughout your busy day.",
    specs: {
      "Brand": "NomadGear",
      "Capacity": "24 oz (710 ml)",
      "Material": "18/8 Pro-Grade Stainless Steel, BPA-Free Cap",
      "Temperature Duration": "Cold for 24 Hours, Hot for 12 Hours",
      "Battery (Cap)": "Rechargeable via Magnetic USB (lasts 30 days)",
      "Water Resistance": "IPX7 Waterproof (Cap only, handwash recommended)"
    },
    features: [
      "Smart touch LED cap displays real-time temperature in °F/°C",
      "Hourly hydration reminders with a glowing color ring on the cap",
      "Leak-proof lid with safety lock",
      "Double-walled vacuum insulation eliminates outer condensation"
    ],
    pros: [
      "Stops you from burning your tongue on hot drinks",
      "Outstanding thermal retention",
      "Elegant matte exterior finish"
    ],
    cons: [
      "Cannot be cleaned in a dishwasher (must handwash)",
      "Reminders are cap-based only (no phone app connection)"
    ]
  },
  {
    id: "prod-108",
    name: "PixelView Go Projector",
    category: "Electronics",
    price: 299.99,
    rating: 4.6,
    reviews: 104,
    image: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=500&auto=format&fit=crop&q=80",
    description: "An ultra-portable smart projector the size of a soda can. Projects up to 100 inches in high definition, running built-in streaming apps. Perfect for backyard movie nights, campsite entertainment, or quick business presentations.",
    specs: {
      "Brand": "PixelView",
      "Resolution": "1080p Full HD Supported (Native 720p)",
      "Brightness": "200 ANSI Lumens",
      "Battery Life": "Up to 2.5 Hours Video, 30 Hours Bluetooth Speaker",
      "Connectivity": "HDMI, USB, Wi-Fi Screen Mirroring, Bluetooth",
      "Audio": "Built-in 360-degree 5W Speaker",
      "Weight": "450g"
    },
    features: [
      "Android Smart TV OS built-in with direct access to Netflix, YouTube, and more",
      "Instant autofocus and automatic vertical keystone correction (±40°)",
      "Doubles as a standalone high-fidelity Bluetooth speaker",
      "USB-C input for power bank support on-the-go"
    ],
    pros: [
      "Extremely compact and lightweight",
      "Great speaker volume for its size",
      "Keystone correction makes setup incredibly fast"
    ],
    cons: [
      "Needs a fairly dark room (200 ANSI lumens is low in daylight)",
      "Remote control feels cheap"
    ]
  }
];
