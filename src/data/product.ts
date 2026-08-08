export interface ColorOption {
  id: string;
  name: string;
  hex: string;
  image: string;
  secondaryImage: string;
  badge?: string;
}

export interface SpecItem {
  label: string;
  value: string;
  subtext?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
  avatar: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PRODUCT_DATA = {
  id: 'earbuds-pro-2-pakistan',
  name: 'Earbuds Pro 2 (Second Generation)',
  tagline: 'Silence The World. Unleash The Sound.',
  badge: '🇵🇰 PAKISTAN SALE — 60% OFF',
  rating: 4.9,
  totalReviews: 2450,
  stockLeft: 18,
  
  regularPrice: 4999,
  discountedPrice: 1999,
  currency: 'Rs. ',
  currencyCode: 'PKR',
  savingsText: 'Save Rs. 3,000 Today',

  bundles: [
    { qty: 1, label: 'Single Pack', discount: 0, bestValue: false, pricePerUnit: 1999 },
    { qty: 2, label: 'Duo Pack (Save Extra Rs. 400)', discount: 10, bestValue: true, pricePerUnit: 1799 },
    { qty: 3, label: 'Triple Pack (Save Extra Rs. 900)', discount: 15, bestValue: false, pricePerUnit: 1699 },
  ],

  colors: [
    {
      id: 'black',
      name: 'Matte Black',
      hex: '#111827',
      image: '/images/black_banner.png',
      secondaryImage: '/images/black_earbuds.jpg',
      badge: 'Best Seller',
    },
    {
      id: 'white',
      name: 'Pearl White',
      hex: '#f9fafb',
      image: '/images/white_banner.jpg',
      secondaryImage: '/images/white_earbuds.jpg',
    },
  ] as ColorOption[],

  heroBadges: [
    { text: '10H Total Playtime', icon: 'BatteryCharging' },
    { text: 'Adaptive Noise Cancellation', icon: 'ShieldCheck' },
    { text: 'Bluetooth 5.3', icon: 'Zap' },
    { text: 'Cash on Delivery Pakistan', icon: 'Truck' },
  ],

  features: [
    {
      id: 'anc',
      title: 'Adaptive Noise Cancellation',
      description: 'Isolate background noise in traffic, office, or gym. Enjoy crystal clear Quran recitations, calls, and music without outside interference.',
      icon: 'VolumeX',
      tag: 'Acoustic Shield'
    },
    {
      id: 'transparency',
      title: 'Smart Transparency Mode',
      description: 'Stay aware of your surroundings while riding a bike or walking outdoors. Balance speech and ambient sounds safely.',
      icon: 'Radio',
      tag: 'Ambient Mode'
    },
    {
      id: 'latency',
      title: 'Ultra-Low Gaming Mode',
      description: 'Zero audio lag for PUBG Mobile, Free Fire, and Call of Duty Mobile. Enemy footsteps and gunfire reach your ears instantaneously.',
      icon: 'Gamepad2',
      tag: 'PUBG Ready'
    },
    {
      id: 'battery',
      title: '10-Hour Total Playtime',
      description: 'Enjoy 3.5 hours of continuous listening per earbud charge + 6.5 hours extended backup with the compact charging case (10 Hours total).',
      icon: 'BatteryCharging',
      tag: 'All-Day Power'
    },
    {
      id: 'fast-charge',
      title: 'Type-C Quick Charging',
      description: 'Charge for just 10 minutes and get up to 1.5 hours of continuous battery backup.',
      icon: 'Zap',
      tag: 'Fast Charge'
    },
    {
      id: 'waterproof',
      title: 'Sweat & Splash Resistant',
      description: 'Built to endure tough workout sweat and light rainy weather during daily commute across Pakistan.',
      icon: 'Droplets',
      tag: 'IPX5 Shield'
    }
  ],

  specCategories: [
    {
      category: 'Audio & Acoustics',
      specs: [
        { label: 'Driver System', value: 'Dynamic Titanium Drivers', subtext: 'Deep punchy bass & crisp treble' },
        { label: 'Noise Control', value: 'Adaptive Noise Cancellation', subtext: 'Dual beamforming noise reduction' },
        { label: 'Microphones', value: 'Quad Microphones with HD Voice', subtext: 'Clear calling on WhatsApp & cellular calls' },
        { label: 'Frequency Response', value: '20 Hz – 20,000 Hz', subtext: 'Rich soundstage balance' }
      ]
    },
    {
      category: 'Battery & Power',
      specs: [
        { label: 'Single Earbud Playtime', value: '3.5 Hours', subtext: 'Continuous playback per charge' },
        { label: 'Total Playtime with Case', value: '10 Hours Total', subtext: 'Wireless charging case backup' },
        { label: 'Charging Type', value: 'USB Type-C Fast Charge', subtext: 'Cable included in box' },
        { label: 'Standby Time', value: '120 Hours', subtext: 'Ultra low battery drain' }
      ]
    },
    {
      category: 'Connectivity & Compatibility',
      specs: [
        { label: 'Bluetooth Version', value: 'Bluetooth 5.3', subtext: '10m - 15m range without dropouts' },
        { label: 'Compatibility', value: 'Android, iPhone, PC, Smart TVs', subtext: 'Universal instant auto-pairing' },
        { label: 'Gaming Latency', value: 'Low Latency Gaming Mode', subtext: 'Optimized for PUBG & FPS gaming' },
        { label: 'Controls', value: 'Smart Touch Controls', subtext: 'Tap for Play/Pause, Call Answer, Volume' }
      ]
    },
    {
      category: 'Pakistan Delivery & Warranty',
      specs: [
        { label: 'Payment Option', value: 'Cash on Delivery (COD)', subtext: 'Pay cash to delivery rider at doorstep' },
        { label: 'Delivery Time', value: '2 - 3 Working Days', subtext: 'Delivery across all cities of Pakistan' },
        { label: 'Inspection Guarantee', value: '7-Day Checking Warranty', subtext: 'Open parcel upon arrival' },
        { label: 'Support', value: 'WhatsApp Customer Care', subtext: '24/7 Pakistani customer support' }
      ]
    }
  ],

  trustBadges: [
    {
      id: 'cod',
      title: 'Cash on Delivery (Pakistan)',
      description: 'Pay cash directly to the courier rider (TCS / Leopard / Trax) when parcel reaches your home.',
      icon: 'Banknote'
    },
    {
      id: 'express-shipping',
      title: 'Free Express Shipping',
      description: 'Free delivery to Karachi, Lahore, Islamabad, Rawalpindi, Peshawar, Multan, Faisalabad & nationwide.',
      icon: 'Truck'
    },
    {
      id: 'inspection',
      title: '7-Day Checking Warranty',
      description: '100% money back & replacement guarantee if any defect is found within 7 days.',
      icon: 'ShieldCheck'
    },
    {
      id: 'warranty',
      title: 'Original Product Guarantee',
      description: 'Guaranteed 100% new stock with premium sound performance and fast pairing.',
      icon: 'Award'
    }
  ],

  reviews: [
    {
      id: 'rev-1',
      author: 'Muhammad Hamza',
      location: 'Verified Buyer from Lahore',
      rating: 5,
      date: 'Yesterday',
      title: 'Best Earbuds under 2000 PKR in Pakistan!',
      comment: 'Honestly surprised by the quality for Rs. 1,999. Bass is heavy, 10 hour total battery backup easily gets me through the day. Delivered in 2 days to Lahore!',
      verified: true,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
    },
    {
      id: 'rev-2',
      author: 'Zainab Bibi',
      location: 'Verified Buyer from Islamabad',
      rating: 5,
      date: '3 days ago',
      title: 'White color looks so elegant!',
      comment: 'Ordered the Pearl White color. Looks like an expensive pair! Solid 10 hour battery life with the case. COD option gave me total peace of mind.',
      verified: true,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    },
    {
      id: 'rev-3',
      author: 'Bilal Ahmed',
      location: 'Verified Buyer from Karachi',
      rating: 5,
      date: '4 days ago',
      title: 'PUBG Mobile zero lag! Fast delivery to Karachi',
      comment: 'Game mode is awesome! No sound delay when firing shots in PUBG. Courier rider brought the package, I inspected it and paid Rs. 1999 cash.',
      verified: true,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
    },
    {
      id: 'rev-4',
      author: 'Usman Farooq',
      location: 'Verified Buyer from Rawalpindi',
      rating: 5,
      date: '1 week ago',
      title: 'Clear calling quality during drive',
      comment: 'Mic clarity is very good on WhatsApp calls. My friend recommended this store and it is 100% genuine.',
      verified: true,
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80'
    }
  ] as Testimonial[],

  faqs: [
    {
      question: 'Is Cash on Delivery (COD) available across all Pakistan?',
      answer: 'Yes! We deliver via Express Courier to all cities and towns in Pakistan including Karachi, Lahore, Islamabad, Rawalpindi, Peshawar, Faisalabad, Multan, Quetta, Gujranwala, Sialkot, and surrounding areas. You pay cash to the rider upon delivery.'
    },
    {
      question: 'What is the price and battery timing of Earbuds Pro 2?',
      answer: 'The total price is strictly Rs. 1,999 PKR with FREE delivery nationwide. The earbuds provide up to 10 Hours of total playtime with the charging case.'
    },
    {
      question: 'Which color variants are available?',
      answer: 'Earbuds Pro 2 is available in two stylish color variants: Matte Black and Pearl White.'
    },
    {
      question: 'How long does delivery take in Pakistan?',
      answer: 'Delivery usually takes 2 to 3 working days depending on your city. You will receive an SMS update when the rider is out for delivery.'
    },
    {
      question: 'Is there a warranty policy?',
      answer: 'Yes, we offer a 7-Day Checking Warranty. If you find any technical issue or fault, our Pakistani WhatsApp support team will immediately arrange a free replacement for you.'
    }
  ] as FaqItem[]
};
