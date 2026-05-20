import { Service, Stylist, Testimonial, FAQItem } from './types';

export const SERVICES: Service[] = [
  // Threading / Waxing
  {
    id: 'brow-shaping',
    name: 'Brow Shaping & Threading',
    category: 'threading-waxing',
    price: 10,
    duration: '15 mins',
    description: 'Expert mapping, precise threading or waxing to sculpt your absolute perfect arch.',
    image: '/src/assets/images/brow_shaping_threading_1779287005437.png',
    popular: true
  },
  {
    id: 'upper-lip',
    name: 'Upper Lip Waxing/Threading',
    category: 'threading-waxing',
    price: 5,
    duration: '10 mins',
    description: 'Clean and quick removal of upper lip hair for smooth makeup application.',
    image: '/src/assets/images/upper_lip_and_brow_1779287023371.png'
  },
  {
    id: 'sideburns',
    name: 'Sideburns Threading',
    category: 'threading-waxing',
    price: 10,
    duration: '15 mins',
    description: 'Clean sideburn sculpting using gentle high-definition threading threads.',
    image: '/src/assets/images/sideburns_threading_1779288478906.png'
  },
  {
    id: 'full-face',
    name: 'Full Face Threading/Waxing Package',
    category: 'threading-waxing',
    price: 28,
    duration: '40 mins',
    description: 'Complete smooth brow, lip, cheeks, sideburns, and forehead cleaning.',
    image: '/src/assets/images/full_face_threading_1779286701263.png',
    popular: false
  },

  // Tinting
  {
    id: 'brow-tinting',
    name: 'Brow Custom Tinting',
    category: 'tinting',
    price: 12,
    duration: '20 mins',
    description: 'Rich, customized pigment tint to define sparse sections and give a fuller brow shape.',
    image: '/src/assets/images/brow_tinting_1779288501194.png',
    popular: true
  },
  {
    id: 'lash-tinting',
    name: 'Semi-Permanent Lash Tinting',
    category: 'tinting',
    price: 15,
    duration: '25 mins',
    description: 'Darken lashes from root to tip to mimic the look of wearing dark, fluttery mascara.',
    image: '/src/assets/images/lash_tinting_1779288523354.png'
  },

  // Eyelash Extensions
  {
    id: 'lash-individual-natural',
    name: 'Individual Lash Extensions (Natural Set)',
    category: 'lashes',
    price: 22,
    duration: '45 mins',
    description: 'Classic single-lash lightweight premium application for a soft and simple wispy look.',
    image: '/src/assets/images/natural_lash_set_1779286722211.png'
  },
  {
    id: 'lash-individual-full',
    name: 'Individual Lash Extensions (Full Dramatic Set)',
    category: 'lashes',
    price: 27,
    duration: '60 mins',
    description: 'Lush, full lashes applied individually for high density, extra dark, and dense visual contrast.',
    image: '/src/assets/images/full_mink_lash_1779286743262.png',
    popular: true
  },
  {
    id: 'mink-lash-natural',
    name: 'Mink Individual Lash Extensions (Natural)',
    category: 'lashes',
    price: 30,
    duration: '60 mins',
    description: 'Ultra-soft faux mink lashes that replicate the lightweight feel and flexibility of natural hair.',
    image: '/src/assets/images/mink_lash_natural_1779288588796.png'
  },
  {
    id: 'mink-lash-full',
    name: 'Mink Individual Lash Extensions (Full)',
    category: 'lashes',
    price: 35,
    duration: '75 mins',
    description: 'Maximum density premium mink lashes for ultimate red-carpet volume, dark look and length.',
    image: '/src/assets/images/full_mink_lash_1779286743262.png'
  },
  {
    id: 'mink-exclusive-fullset',
    name: 'Mink Luxe Extensions Full Set',
    category: 'lashes',
    price: 90,
    duration: '120 mins',
    description: 'Our absolute signature hand-crafted master artist mink set, lightweight yet dense, maximum lifespan.',
    image: '/src/assets/images/mink_luxe_lash_1779288565704.png',
    popular: true
  },

  // Facials
  {
    id: 'facial-express',
    name: 'Aroma Express Facial (20 Mins)',
    category: 'facials',
    price: 25,
    duration: '20 mins',
    description: 'Quick skin reset: deep cleanse, exfoliation, hydration, and aromatherapy massage.',
    image: '/src/assets/images/facial_clean_177928628070.png'
  },
  {
    id: 'facial-gold',
    name: 'Luxury Gold Radiance Facial',
    category: 'facials',
    price: 45,
    duration: '45 mins',
    description: 'Dazzling 24K gold active gel mask to promote skin brightness, collagen boost and extreme hydration.',
    image: '/src/assets/images/facial_gold_1779288607736.png'
  },
  {
    id: 'facial-full-deluxe',
    name: 'Full Deep Cleansing Facial & Extraction',
    category: 'facials',
    price: 65,
    duration: '60 mins',
    description: 'Deep steam pore prep, extraction, clarifying clay mask, cold-globe facial massage and serums.',
    image: '/src/assets/images/facial_clean_1779288628070.png',
    popular: true
  },

  // Waxing / Body
  {
    id: 'wax-underarms',
    name: 'Underarms Waxing',
    category: 'body-wax',
    price: 15,
    duration: '15 mins',
    description: 'Gentle honey gold hard wax to leave underarms flawlessly smooth and soft.',
    image: '/src/assets/images/waxing_brow_mapping_1779288648422.png'
  },
  {
    id: 'wax-brazilian',
    name: 'Full Brazilian Wax (Signature Soft Wax)',
    category: 'body-wax',
    price: 50,
    duration: '35 mins',
    description: 'Fast, highly private, sanitary Brazilian hair removal with calming aftercare tea tree oils.',
    image: '/src/assets/images/waxing_brow_mapping_1779288648422.png'
  },

  // Henna
  {
    id: 'henna-tattoo',
    name: 'Fine Henna Brows & Tattoos',
    category: 'henna',
    price: 10,
    duration: '25 mins',
    description: 'Elegant custom organic skin/brow staining for structured, long-lasting aesthetic definition.',
    image: '/src/assets/images/organic_henna_1779288544017.png'
  }
];

export const STYLISTS: Stylist[] = [
  {
    id: 'nina',
    name: 'Nina Alvarez',
    role: 'Founder & Head Lash Artist',
    rating: 4.9,
    reviews: 247,
    image: '/src/assets/images/nina_avatar_1779286032435.png',
    specialty: 'Mink Lash Master & Brow Threading Architect',
    bio: 'Nina has over 8 years of cosmetic skin and lash architecture experience, trained in luxury boutique medspas.'
  },
  {
    id: 'kamila',
    name: 'Kamila Chen',
    role: 'Senior Aesthetician & Brow Lamination Expert',
    rating: 4.8,
    reviews: 184,
    image: '/src/assets/images/kamila_avatar_1779288668456.png',
    specialty: 'Henna Brows, Lifts & Glow Facials',
    bio: 'Kamila is passionate about symmetric geometry and vegan organic aftercare products.'
  },
  {
    id: 'sophia',
    name: 'Sophia Laurent',
    role: 'Lash & Body Specialist',
    rating: 4.9,
    reviews: 112,
    image: '/src/assets/images/sophia_avatar_1779288689057.png',
    specialty: 'Classic/Hybrid Lashes & High-Speed Waxing',
    bio: 'Sophia is renowned for her feather-light touch and making first-time clients feel incredibly safe and relaxed.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    rating: 5,
    text: 'I booked the Mink Luxe Extensions Full Set with Nina, and oh my gosh—I got so many compliments on my Instagram feed! They look gorgeous, feel incredibly lightweight, and lasted almost 6 full weeks without any itchiness.',
    service: 'Mink Luxe Extensions Full Set',
    date: 'May 12, 2026',
    image: '/src/assets/images/client_sarah_1779288710889.png'
  },
  {
    id: '2',
    name: 'Elena Rostova',
    rating: 5,
    text: 'Brow Shaping & Custom Tinting here is an absolute game-changer. They mapping is completely symmetrical and actually fits my bone structure. The studio is beautifully designed too—total luxury!',
    service: 'Brow Shaping & Threading + Tinting',
    date: 'April 28, 2026',
    image: '/src/assets/images/client_elena_1779288730519.png'
  },
  {
    id: '3',
    name: 'Dominique Vance',
    rating: 5,
    text: 'The 24K Gold Radiance Facial left my face literally shining for a week straight! Plus, the staff are so meticulous and clean. Booking online was effortless and I loved the custom reminder card they send you.',
    service: 'Luxury Gold Radiance Facial',
    date: 'May 05, 2026',
    image: '/src/assets/images/client_dominique_1779288750149.png'
  }
];

export const FAQS: FAQItem[] = [
  {
    category: 'booking',
    question: 'How do I book an appointment & what is your policy?',
    answer: 'Appointments must be booked online through our secure scheduling system. We charge a small holding authorization to secure your slot. Walk-ins are welcome but are subject to stylist availability, so booking is highly recommended!'
  },
  {
    category: 'booking',
    question: 'What is your cancellation/reschedule policy?',
    answer: 'We request a minimum of 24 hours notice for any cancellation or rescheduling. Cancellations made less than 24 hours before your slot may incur a 50% service fee to compensate the artist.'
  },
  {
    category: 'aftercare',
    question: 'What is the recommended lash extension aftercare?',
    answer: 'Keep lashes strictly dry for the first 24-48 hours. Avoid oil-based cleansers, makeup removers, or waterproof mascara. Brush them gently every morning with a clean spooley (which we provide free with every set!).'
  },
  {
    category: 'aftercare',
    question: 'How long do Lash Lifts and Brow Tinting last?',
    answer: 'A high-end Lash Lift lasts up to 6-8 weeks depending on your hair cycle. Brow Tinting generally retains full pigment for 3-4 weeks on brow hairs and up to a week stain on the underlying skin.'
  },
  {
    category: 'general',
    question: 'What forms of payment do you accept?',
    answer: 'We proudly accept Apple Pay, Zelle, Visa, Mastercard, American Express, and pre-purchased BL Brow & Lash Studio Gift Cards.'
  }
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    before: '/src/assets/images/lash_lift_before_1779288773747.png',
    after: '/src/assets/images/lash_lift_result_1779286053000.png',
    title: 'Luxury Lash Lift & Fine Tinting',
    service: 'Lash Lift & Brow Threading'
  },
  {
    id: 'g2',
    before: '/src/assets/images/mink_extensions_before_1779288794503.png',
    after: '/src/assets/images/mink_luxe_lash_1779288565704.png',
    title: 'Mink Luxe Hybrid Extensions',
    service: 'Mink Luxe Extensions Full Set'
  },
  {
    id: 'g3',
    before: '/src/assets/images/brow_tint_before_1779288815548.png',
    after: '/src/assets/images/organic_henna_1779288544017.png',
    title: 'Brow Sculpting & Custom Henna Tint',
    service: 'Brow Shaping & Henna Tint'
  }
];

export const INSTAGRAM_POSTS = [
  {
    id: 'inst1',
    image: '/src/assets/images/ig_lash_close_down_1779288837245.png',
    likes: '1,240',
    comments: '42',
    type: 'reels'
  },
  {
    id: 'inst2',
    image: '/src/assets/images/ig_brow_shaping_threading_1779288860073.png',
    likes: '891',
    comments: '18',
    type: 'image'
  },
  {
    id: 'inst3',
    image: '/src/assets/images/ig_lash_spoolie_brush_1779288879550.png',
    likes: '2,105',
    comments: '109',
    type: 'reels'
  },
  {
    id: 'inst4',
    image: '/src/assets/images/ig_brow_lamination_fluffy_1779288898336.png',
    likes: '648',
    comments: '11',
    type: 'image'
  },
  {
    id: 'inst5',
    image: '/src/assets/images/natural_lash_set_1779286722211.png',
    likes: '3,012',
    comments: '155',
    type: 'reels'
  },
  {
    id: 'inst6',
    image: '/src/assets/images/full_mink_lash_1779286743262.png',
    likes: '1,452',
    comments: '39',
    type: 'image'
  }
];
