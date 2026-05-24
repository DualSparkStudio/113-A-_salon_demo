import { img } from './images';

export { img };

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const services = [
  {
    id: 'hair-styling',
    title: 'Hair Styling',
    description: 'Precision cuts, blowouts, and editorial styling crafted by master stylists.',
    price: 85,
    icon: 'Scissors',
    image: img.services.hairStyling,
  },
  {
    id: 'hair-coloring',
    title: 'Hair Coloring',
    description: 'Balayage, highlights, and bespoke color transformations with premium products.',
    price: 150,
    icon: 'Palette',
    image: img.services.hairColoring,
  },
  {
    id: 'bridal-makeup',
    title: 'Bridal Makeup',
    description: 'Flawless bridal looks with long-lasting luxury cosmetics and expert artistry.',
    price: 250,
    icon: 'Sparkles',
    image: img.services.bridalMakeup,
  },
  {
    id: 'skincare',
    title: 'Skincare',
    description: 'Advanced facials, peels, and rejuvenation treatments for radiant skin.',
    price: 120,
    icon: 'Droplets',
    image: img.services.skincare,
  },
  {
    id: 'nails',
    title: 'Nails',
    description: 'Luxury manicures, pedicures, and nail art with premium gel systems.',
    price: 65,
    icon: 'Gem',
    image: img.services.nails,
  },
  {
    id: 'spa-massage',
    title: 'Spa & Massage',
    description: 'Therapeutic massages and spa rituals for complete mind-body renewal.',
    price: 180,
    icon: 'Flower2',
    image: img.services.spa,
  },
];

export const stats = [
  { label: 'Years Experience', value: 10, suffix: '+' },
  { label: 'Happy Clients', value: 20, suffix: 'k+' },
  { label: 'Premium Stylists', value: 45, suffix: '+' },
];

export const aboutCounters = [
  { label: 'Clients Served', value: 25000, suffix: '+' },
  { label: 'Branches', value: 8, suffix: '' },
  { label: 'Expert Stylists', value: 45, suffix: '+' },
];

export const galleryImages = [
  { src: img.gallery[0], alt: 'Hair styling', tall: true },
  { src: img.gallery[1], alt: 'Salon interior', tall: false },
  { src: img.gallery[2], alt: 'Makeup artistry', tall: false },
  { src: img.gallery[3], alt: 'Skincare treatment', tall: true },
  { src: img.gallery[4], alt: 'Nail art', tall: false },
  { src: img.gallery[5], alt: 'Spa experience', tall: true },
  { src: img.gallery[6], alt: 'Bridal look', tall: false },
  { src: img.gallery[7], alt: 'Color treatment', tall: false },
];

export const testimonials = [
  {
    name: 'Sophia Laurent',
    role: 'Fashion Editor',
    image: img.testimonials[0],
    rating: 5,
    review:
      'An absolutely transcendent experience. The attention to detail and calm atmosphere exceeded every expectation. My hair has never looked this stunning.',
  },
  {
    name: 'Isabella Chen',
    role: 'Bridal Client',
    image: img.testimonials[1],
    rating: 5,
    review:
      'Lumière made my wedding day flawless. The bridal team was professional, warm, and incredibly talented. I felt like royalty from start to finish.',
  },
  {
    name: 'Amara Williams',
    role: 'Regular Client',
    image: img.testimonials[2],
    rating: 5,
    review:
      'This is not just a salon — it is a sanctuary. Every visit feels like a retreat. The stylists truly understand modern luxury and personal care.',
  },
  {
    name: 'Victoria Hayes',
    role: 'Celebrity Stylist',
    image: img.testimonials[3],
    rating: 5,
    review:
      'World-class expertise in an impeccably designed space. I recommend Lumière to all my clients seeking premium beauty experiences.',
  },
];

export const membershipPlans = [
  {
    name: 'Essence',
    price: 99,
    period: 'month',
    image: img.membership[0],
    features: ['2 Hair Services', '10% Product Discount', 'Priority Booking', 'Complimentary Consultation'],
    popular: false,
  },
  {
    name: 'Radiance',
    price: 199,
    period: 'month',
    image: img.membership[1],
    features: ['4 Premium Services', '20% Product Discount', 'VIP Lounge Access', 'Free Spa Add-on', 'Dedicated Stylist'],
    popular: true,
  },
  {
    name: 'Opulence',
    price: 399,
    period: 'month',
    image: img.membership[2],
    features: ['Unlimited Services', '30% Product Discount', 'Private Suite Access', 'Home Visits', 'Annual Gift Package'],
    popular: false,
  },
];

export const products = [
  { name: 'Rose Elixir Serum', price: 89, category: 'Skincare', image: img.products[0] },
  { name: 'Silk Repair Shampoo', price: 45, category: 'Haircare', image: img.products[1] },
  { name: 'Velvet Matte Lip', price: 38, category: 'Makeup', image: img.products[2] },
  { name: 'Blush Nail Set', price: 55, category: 'Nails', image: img.products[3] },
];

export const branches = [
  { name: 'Beverly Hills', address: '9600 Wilshire Blvd, Beverly Hills, CA', image: img.branches[0], lat: 34.0676, lng: -118.4004 },
  { name: 'Manhattan', address: '575 Fifth Ave, New York, NY', image: img.branches[1], lat: 40.758, lng: -73.9785 },
  { name: 'Miami', address: '1001 Lincoln Rd, Miami Beach, FL', image: img.branches[2], lat: 25.7907, lng: -80.13 },
];

export const instagramReels = [
  { id: 1, thumbnail: img.reels[0], views: '12.4K' },
  { id: 2, thumbnail: img.reels[1], views: '8.7K' },
  { id: 3, thumbnail: img.reels[2], views: '15.2K' },
  { id: 4, thumbnail: img.reels[3], views: '9.1K' },
];

export const stylistProfiles = [
  { name: 'Elena Voss', specialty: 'Color & Balayage', experience: '12 years', image: img.stylists[0] },
  { name: 'Marcus Reid', specialty: 'Precision Cuts', experience: '10 years', image: img.stylists[1] },
  { name: 'Aria Nakamura', specialty: 'Bridal & Editorial', experience: '8 years', image: img.stylists[2] },
];

export const beforeAfter = {
  before: img.beforeAfter.before,
  after: img.beforeAfter.after,
};

export const heroPoster = img.hero.bg;

export const heroMarqueeItems = [
  'Modern Hair',
  'Bridal Beauty',
  'Spa Rituals',
  'Color Artistry',
  'Skincare',
  'Nail Studio',
];

export const heroShowcase = [
  {
    src: img.hero.showcase1,
    alt: 'Hair styling',
    rotate: -6,
    zIndex: 30,
    className: 'w-52 md:w-64 h-72 md:h-80 -rotate-6 top-0 right-0',
    delay: 0.2,
  },
  {
    src: img.hero.showcase2,
    alt: 'Makeup artistry',
    rotate: 8,
    zIndex: 20,
    className: 'w-44 md:w-56 h-60 md:h-72 rotate-8 top-24 right-32 md:right-48',
    delay: 0.4,
  },
  {
    src: img.hero.showcase3,
    alt: 'Salon experience',
    rotate: -3,
    zIndex: 10,
    className: 'w-40 md:w-48 h-52 md:h-64 -rotate-3 bottom-4 right-8 md:right-16',
    delay: 0.6,
  },
];

export const sectionImages = {
  offer: img.offer,
  booking: img.booking,
  aiStylist: img.hero.showcase2,
};
