// src/config/siteConfig.js

export const siteConfig = {
  companyName: 'ABTMED AESTHETICS',
  tagline: 'The Art of Refined Contouring',
  description: 'West Africa’s premier destination for bespoke aesthetic artistry. Specializing in face slimming, body fillers, and post-operative recovery in Ikoyi, lagos.',
  phone: '+234 800 123 4567',
  whatsappNumber: '2348001234567',
  email: 'concierge@ABTMEDaesthetics.ng',
  address: '12 Bourdillon Road, Ikoyi, lagos',
  // Default URL used if a service doesn't have a specific one
  calendlyUrl: 'https://calendly.com/ABTMEDaesthetics/private-consultation',
  formspreeEndpoint: 'https://formspree.io/f/your-form-id',
  social: {
    instagram: 'https://instagram.com/ABTMEDaesthetics',
    facebook: 'https://facebook.com/ABTMEDaesthetics',
  },
  meta: {
    twitterHandle: '@ABTMEDaesthetics',
    siteUrl: 'https://ABTMEDaesthetics.ng',
    ogImage: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200', 
  },
  assets: {
    heroImage: 'https://unsplash.com/photos/PqyzuzFiQfY/download?force=true&w=2400', 
    aboutImage: 'https://unsplash.com/photos/g-m8EDc4X6Q/download?force=true&w=2400',
  }
}

export const servicesData = [
  {
    id: 'face-slimming',
    title: 'Face Slimming',
    bookingUrl: 'https://calendly.com/ABTMEDaesthetics/facial-architecture', // UNIQUE LINK
    shortDesc: 'Precision masseter reduction for a refined, slimmed jawline profile.',
    fullDesc: 'A masterclass in facial symmetry. Our Facial Architecture service utilizes high-potency neuromodulators to slim the masseter muscles, creating a sophisticated V-line contour that highlights your natural bone structure without surgery.',
    image: 'https://unsplash.com/photos/1rEpbWlm7dA/download?force=true&w=2400', 
    priceRange: 'From ₦200,000',
    duration: '45 mins',
    benefits: ['Structural refinement', 'Tension relief', 'Zero downtime'],
  },
  {
    id: 'body-fillers',
    title: 'Body Fillers',
    bookingUrl: 'https://calendly.com/ABTMEDaesthetics/body-sculpt', // UNIQUE LINK
    shortDesc: 'Advanced biostimulators to enhance curves and restore skin elasticity.',
    fullDesc: 'Designed for the modern silhouette. We use medical-grade biostimulators and high-density HA to artfully enhance hip dips, gluteal volume, and décolletage.',
    image: 'https://unsplash.com/photos/Ks98x8zVESA/download?force=true&w=2400',
    priceRange: 'Consultation Required',
    duration: '60-90 mins',
    benefits: ['Liquid Silhouette Enhancement', 'Collagen Induction', 'Immediate Lift'],
  },
  {
    id: 'post-op-lymphatic',
    title: 'Post-op Lymphatic',
    bookingUrl: 'https://calendly.com/ABTMEDaesthetics/recovery-suite', // UNIQUE LINK
    shortDesc: 'Specialized manual lymphatic drainage for elite post-surgical care.',
    fullDesc: 'The essential final step in your surgical journey. Our practitioners provide specialized manual drainage to accelerate healing after BBL, Liposuction, or Tummy Tucks.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800',
    priceRange: '₦75,000 per session',
    duration: '60 mins',
    benefits: ['Post-Op Optimization', 'Edema Reduction', 'Tissue Smoothing'],
  },
  {
    id: 'threads',
    title: 'Lift & Suspension',
    bookingUrl: 'https://calendly.com/ABTMEDaesthetics/threads', // UNIQUE LINK
    shortDesc: 'Non-surgical lifting using premium PDO & PCL suspension threads.',
    fullDesc: 'Defy gravity with our bespoke thread lifting protocols. By strategically placing absorbable suspension sutures, we provide an instant lift to jowls, brows, and the mid-face.',
    image: 'https://unsplash.com/photos/qJ1mYraktLg/download?force=true&w=2400',
    priceRange: 'From ₦450,000',
    duration: '60 mins',
    benefits: ['Instant Suspension', 'Neocollagenesis', 'Durable Results'],
  },
  {
    id: 'botox',
    title: 'Botox',
    bookingUrl: 'https://calendly.com/ABTMEDaesthetics/neuromodulation', // UNIQUE LINK
    shortDesc: 'Sophisticated wrinkle relaxation for a rested, timeless aesthetic.',
    fullDesc: 'Erase the traces of time while preserving the soul of your expression. Our "Baby Botox" approach ensures you look refreshed and rejuvenated.',
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800',
    priceRange: 'From ₦150,000',
    duration: '30 mins',
    benefits: ['Preventative Aging', 'Expressive Balance', 'Pore Refinement'],
  },
  {
    id: 'fillers',
    title: 'Fillers',
    bookingUrl: 'https://calendly.com/ABTMEDaesthetics/fillers', // UNIQUE LINK
    shortDesc: 'Hyaluronic acid artistry for lips, cheeks, and mid-face support.',
    fullDesc: 'Using the world’s most exclusive filler ranges, we restore lost volume and structural support with a focus on "undetectable enhancement."',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800',
    priceRange: 'From ₦180,000',
    duration: '45 mins',
    benefits: ['Hydrated Definition', 'Deep Tissue Support', 'Harmonious Balance'],
  },
]