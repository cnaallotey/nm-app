import { Product } from '@/types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'ds-5in1-massager',
    name: '5-in-1 Multifunctional Facial Massager & Cleanser',
    slug: '5-in-1-facial-massager-cleanser',
    tagline: 'Professional Spa Experience at Home',
    description: 'Transform your daily skincare routine with the 5-in-1 Electric Facial Massager. Features 5 interchangeable rotating heads designed to gently exfoliate dead skin, stimulate blood circulation, deep cleanse pores, remove calluses, and massage facial muscles for an immediate lifted glow.',
    shortDescription: '5 interchangeable heads for deep pore cleansing, gentle exfoliation, and rejuvenating facial massage.',
    benefits: [
      'Removes deep-seated dirt, makeup residue, and excess sebum',
      'Stimulates collagen production and blood flow for a youthful glow',
      'Enhances absorption of serums and moisturizers by up to 3x',
      'Gentle on sensitive skin with two adjustable rotation speeds',
      'Compact, lightweight, and perfect for travel'
    ],
    howToUse: [
      'Wash face with lukewarm water and apply your favorite cleanser.',
      'Attach the soft brush head and gently glide over face in circular motions for 60 seconds.',
      'Rinse face and pat dry with a clean towel.',
      'Apply your serum and switch to the rolling massage head for lifting effects.'
    ],
    skinType: 'All Skin Types (Oily, Dry, Combination, Normal)',
    price: 150,
    compareAtPrice: 195,
    category: 'tools',
    images: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1512290900672-1f4a9b6c085b?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true,
    stockQuantity: 24,
    featured: true,
    badge: 'Best Seller',
    rating: 4.9,
    reviewCount: 48,
    tags: ['facial brush', 'beauty tool', 'massager', 'cleansing', 'glowing skin'],
    seo: {
      metaTitle: '5-in-1 Electric Facial Massager & Cleanser | DS Beauty Care Ghana',
      metaDescription: 'Shop the authentic 5-in-1 Facial Cleanser in Ghana. Deep pore cleaning, exfoliation & gentle massage for glowing skin. Fast delivery in Accra & nationwide.',
      keywords: ['5 in 1 facial massager', 'facial cleanser Ghana', 'beauty tools Accra', 'DS Beauty Care']
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'ds-retinol-serum',
    name: 'Advanced Retinol 2.5% Age-Defying Night Serum',
    slug: 'advanced-retinol-night-serum',
    tagline: 'Renew, Firm & Smooth Fine Lines Overnight',
    description: 'An advanced dermatologist-formulated Retinol serum combined with Hyaluronic Acid and Vitamin E. Formulated to accelerate cellular turnover, minimize fine lines, refine skin texture, and fade stubborn hyperpigmentation without harsh irritation.',
    shortDescription: 'Potent Retinol + Hyaluronic Acid night treatment for smooth, firm, and radiant youthful skin.',
    benefits: [
      'Visibly reduces fine lines, wrinkles, and crow’s feet',
      'Fades dark spots, acne scars, and uneven hyperpigmentation',
      'Boosts natural collagen synthesis for firmer, bouncier skin',
      'Infused with soothing botanical extracts to prevent dryness'
    ],
    howToUse: [
      'Use at night only on clean, dry skin.',
      'Dispense 3-4 drops onto palms and gently press onto face and neck.',
      'Follow with a hydrating moisturizer.',
      'Always apply sunscreen (SPF 30+) during daytime.'
    ],
    skinType: 'Normal, Mature, Combination, Acne-Prone',
    volumeOrSize: '30ml / 1.0 fl oz',
    price: 120,
    compareAtPrice: 160,
    category: 'serums',
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1608248597359-54bc0eef06eb?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true,
    stockQuantity: 30,
    featured: true,
    badge: 'Trending',
    rating: 4.8,
    reviewCount: 35,
    tags: ['retinol', 'anti-aging', 'serum', 'dark spots', 'night routine'],
    seo: {
      metaTitle: 'Advanced Retinol 2.5% Night Serum | DS Beauty Care',
      metaDescription: 'Get clear, youthful skin with our authentic Retinol Serum in Ghana. Fades hyperpigmentation, tightens pores and smooths wrinkles.',
      keywords: ['retinol serum Ghana', 'anti-aging skincare Accra', 'DS Beauty Retinol', 'glowing skin serum']
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'ds-vitamin-c-serum',
    name: 'Dr. Rashel Vitamin C Radiant Brightening Face Serum',
    slug: 'vitamin-c-radiant-brightening-serum',
    tagline: 'Instant Radiance & Dark Spot Correction',
    description: 'Enriched with concentrated Vitamin C and Hyaluronic Acid, this high-potency glow serum defends skin against free radical damage, brightens dull complexion, and delivers intense 24-hour hydration for that signature DS Beauty Care radiant glow.',
    shortDescription: 'Antioxidant-rich Vitamin C serum for glass-skin brightness, spot reduction, and hydration.',
    benefits: [
      'Evens out skin tone and brightens dull, tired complexion',
      'Lightens sun spots, melasma, and post-acne dark marks',
      'Neutralizes environmental free radicals and UV oxidative stress',
      'Non-greasy, fast-absorbing lightweight texture'
    ],
    howToUse: [
      'Apply 3-5 drops in the morning and evening on cleansed face.',
      'Massage in upward circular motions until fully absorbed.',
      'Follow with moisturizer and daytime sunscreen.'
    ],
    skinType: 'All Skin Types (Ideal for Dull & Hyperpigmented Skin)',
    volumeOrSize: '50ml',
    price: 95,
    compareAtPrice: 130,
    category: 'serums',
    images: [
      'https://images.unsplash.com/photo-1608248597359-54bc0eef06eb?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true,
    stockQuantity: 40,
    featured: true,
    badge: 'Popular',
    rating: 4.9,
    reviewCount: 62,
    tags: ['vitamin c', 'brightening', 'glow', 'hyperpigmentation', 'dr rashel'],
    seo: {
      metaTitle: 'Vitamin C Brightening Face Serum | DS Beauty Care Ghana',
      metaDescription: 'Achieve radiant, glowing glass skin with Vitamin C Face Serum. Order authentic skincare in Ghana with fast delivery.',
      keywords: ['vitamin c serum Ghana', 'brightening serum Accra', 'DS Beauty Care', 'dr rashel serum']
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'ds-greentea-mask-stick',
    name: 'Green Tea Purifying Pore-Cleansing Clay Mask Stick',
    slug: 'green-tea-cleansing-clay-mask-stick',
    tagline: 'Mess-Free Deep Detox & Oil Control',
    description: 'The viral Green Tea Clay Mask Stick features solid rotating head design for hassle-free application. Infused with organic Green Tea extracts and mineral clay, it penetrates deep into pores to absorb excess oil, clear blackheads, and restore moisture balance.',
    shortDescription: 'Convenient roll-on green tea clay mask to dissolve blackheads and control oily shine.',
    benefits: [
      'Mess-free twist-up roll-on applicator for effortless application',
      'Regulates oil production without stripping natural skin moisture',
      'Purifies clogged pores, reduces acne breakouts and redness',
      'Leaves skin feeling refreshed, matte, and silky soft'
    ],
    howToUse: [
      'Spin out the paste and apply evenly across face avoiding eyes and lips.',
      'Leave on for 10-15 minutes until dry.',
      'Rinse thoroughly with warm water and follow with your toner/serum.',
      'Use 2-3 times a week for oily skin, 1-2 times for dry skin.'
    ],
    skinType: 'Oily, Combination, Acne-Prone Skin',
    volumeOrSize: '40g',
    price: 75,
    compareAtPrice: 100,
    category: 'masks',
    images: [
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1567928805162-f6738749a78e?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true,
    stockQuantity: 50,
    featured: true,
    badge: 'Viral Pick',
    rating: 4.7,
    reviewCount: 29,
    tags: ['green tea', 'mask stick', 'blackheads', 'oil control', 'clay mask'],
    seo: {
      metaTitle: 'Green Tea Cleansing Clay Mask Stick | DS Beauty Care',
      metaDescription: 'Shop viral Green Tea Mask Stick in Ghana. Mess-free blackhead removal, oil control & pore detoxifying for smooth skin.',
      keywords: ['green tea mask stick Ghana', 'clay mask Accra', 'blackhead removal mask', 'DS Beauty Care']
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'ds-sonic-silicone-cleanser',
    name: 'Rechargeable Sonic Vibrating Silicone Facial Cleanser',
    slug: 'sonic-silicone-facial-cleanser',
    tagline: 'Ultrasonic Pulse Deep Cleansing & Firming',
    description: 'Engineered with medical-grade ultra-hygienic silicone and high-frequency sonic vibrations (up to 8,000 pulses per minute). Gently unclogs 99.5% of dirt, grease, and dead skin cells while providing relaxing anti-aging facial massage.',
    shortDescription: 'Waterproof sonic silicone brush for 99.5% dirt removal and gentle micro-pulsing massage.',
    benefits: [
      '100% waterproof design with long-lasting USB rechargeable battery',
      'Soft silicone bristles 35x more hygienic than standard nylon brushes',
      'Multiple intensity vibration modes tailored for sensitive to oily zones',
      'Stimulates micro-circulation for a sculpted, radiant complexion'
    ],
    howToUse: [
      'Dampen face and apply cleanser directly to skin or brush head.',
      'Turn on device and adjust vibration speed.',
      'Move in gentle circular strokes across cheeks, forehead, nose, and chin for 1 minute.',
      'Rinse face and device with water.'
    ],
    skinType: 'All Skin Types (Including Ultra Sensitive)',
    price: 130,
    compareAtPrice: 175,
    category: 'tools',
    images: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1512290900672-1f4a9b6c085b?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true,
    stockQuantity: 18,
    featured: true,
    badge: 'Trending',
    rating: 5.0,
    reviewCount: 41,
    tags: ['sonic cleanser', 'silicone brush', 'waterproof', 'beauty device'],
    seo: {
      metaTitle: 'Sonic Silicone Facial Cleanser | DS Beauty Care Ghana',
      metaDescription: 'Buy rechargeable silicone sonic facial cleanser in Ghana. Deep pore cleaning with waterproof ultrasonic pulses. Fast delivery.',
      keywords: ['silicone face brush Ghana', 'sonic cleanser Accra', 'DS Beauty Care gadgets']
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'ds-manual-facial-brush',
    name: 'Dual-Sided Soft Silicone Manual Facial Cleansing Brush',
    slug: 'dual-sided-silicone-facial-brush',
    tagline: 'Gentle Daily Cleansing & Exfoliating',
    description: 'An ergonomic dual-action cleansing tool. One side features ultra-fine soft microfibers for foaming deep cleanse, while the reverse side has flexible silicone bristles for gentle exfoliation and blackhead removal around nose and chin.',
    shortDescription: 'Dual-sided manual brush with micro-soft bristles & silicone exfoliator pad.',
    benefits: [
      'No batteries or charging needed – always ready to use',
      'Creates rich, luxurious foam with minimal cleanser',
      'Standing ergonomic base keeps brush clean and dry between uses',
      'Ultra gentle on delicate facial skin'
    ],
    howToUse: [
      'Wet brush and pump cleanser on the soft bristle side.',
      'Work into a lather and gently massage over face.',
      'Use the silicone reverse side on T-zone to exfoliate blackheads.',
      'Rinse brush and stand upright to air dry.'
    ],
    skinType: 'All Skin Types',
    price: 45,
    compareAtPrice: 65,
    category: 'tools',
    images: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true,
    stockQuantity: 60,
    featured: false,
    rating: 4.8,
    reviewCount: 22,
    tags: ['manual brush', 'exfoliator', 'pore cleanser', 'daily skincare'],
    seo: {
      metaTitle: 'Dual-Sided Facial Cleansing Brush | DS Beauty Care Ghana',
      metaDescription: 'Affordable manual double-sided silicone facial cleansing brush. Soft bristles & exfoliator for clean glowing skin.',
      keywords: ['facial brush Ghana', 'manual skin brush', 'DS Beauty Care']
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'ds-mini-beauty-fan',
    name: 'Portable USB Mini Handheld Beauty & Lash Fan',
    slug: 'portable-usb-mini-beauty-fan',
    tagline: 'Quick-Dry Setting Spray, Serums & Lashes',
    description: 'A stylish, pocket-sized USB rechargeable mini fan with standing base. Essential for beauty lovers to speed-dry setting sprays, toners, lash adhesives, and nail polish, or keep cool in warm weather.',
    shortDescription: 'Compact USB rechargeable fan with stand for drying skincare, makeup & lashes.',
    benefits: [
      'Quiet, powerful 3-speed airflow settings',
      'Includes detachable desk standing dock',
      'USB rechargeable with long battery endurance',
      'Ultra-compact design fits effortlessly into your handbag'
    ],
    howToUse: [
      'Charge via included USB cable.',
      'Press power button to cycle through speed settings.',
      'Hold 15cm from face to set makeup or dry serums.'
    ],
    skinType: 'Universal Accessory',
    price: 55,
    compareAtPrice: 80,
    category: 'accessories',
    images: [
      'https://images.unsplash.com/photo-1583209814683-c023dd293cc6?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true,
    stockQuantity: 35,
    featured: false,
    badge: 'Must Have',
    rating: 4.9,
    reviewCount: 19,
    tags: ['mini fan', 'beauty fan', 'lash fan', 'makeup accessory', 'usb fan'],
    seo: {
      metaTitle: 'Portable USB Beauty & Lash Fan | DS Beauty Care Ghana',
      metaDescription: 'Pocket USB mini handheld beauty fan in Ghana. Perfect for drying lashes, setting sprays, and cooling off on the go.',
      keywords: ['mini fan Ghana', 'lash fan Accra', 'beauty accessories Ghana']
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'ds-charcoal-detox-set',
    name: 'Bamboo Charcoal Deep Detox Mask & Cleanser Set',
    slug: 'charcoal-deep-detox-mask-cleanser-set',
    tagline: 'Purify, Unclog Pores & Rebalance Skin',
    description: 'Complete detoxifying skincare set featuring Activated Bamboo Charcoal peel-off mask, deep purifying cleanser, and organic Konjac cleansing sponge. Magnetically draws out environmental pollutants, blackheads, and impurities.',
    shortDescription: 'Bamboo charcoal peel-off mask + purifying cleanser + konjac sponge detox set.',
    benefits: [
      'Activated charcoal draws out stubborn impurities and micro-pollution',
      'Minimizes the appearance of enlarged pores',
      'Includes Konjac sponge for 100% natural, gentle buffing',
      'Controls excess shine and prevents acne flare-ups'
    ],
    howToUse: [
      'Cleanse face with the charcoal foaming cleanser and konjac sponge.',
      'Apply an even layer of the peel-off mask to T-zone.',
      'Let dry completely for 20 minutes and gently peel upward from edges.',
      'Rinse any residue and follow with hydrating serum.'
    ],
    skinType: 'Oily, Congested & Acne-Prone Skin',
    price: 110,
    compareAtPrice: 150,
    category: 'masks',
    images: [
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true,
    stockQuantity: 28,
    featured: true,
    badge: 'Complete Set',
    rating: 4.8,
    reviewCount: 31,
    tags: ['charcoal mask', 'detox', 'blackheads', 'konjac sponge', 'pore cleaner'],
    seo: {
      metaTitle: 'Bamboo Charcoal Detox Mask & Cleanser Set | DS Beauty Care',
      metaDescription: 'Complete charcoal detox skincare set with peel-off mask and konjac sponge in Ghana. Deep pore cleaning and blackhead extraction.',
      keywords: ['charcoal mask Ghana', 'blackhead peel off mask', 'DS Beauty Care']
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];
