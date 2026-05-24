/**
 * Local salon images (Pexels — free for commercial use)
 * Re-download: npm run images  (or scripts/download-salon-images.ps1)
 */
export const img = {
  hero: {
    bg: '/images/hero/hero-bg.jpg', // salon interior
    showcase1: '/images/hero/showcase-1.jpg', // hair styling
    showcase2: '/images/hero/showcase-2.jpg', // bridal makeup
    showcase3: '/images/hero/showcase-3.jpg', // hair wash / salon
  },
  services: {
    hairStyling: '/images/services/hair-styling.jpg',
    hairColoring: '/images/services/hair-coloring.jpg',
    bridalMakeup: '/images/services/bridal-makeup.jpg',
    skincare: '/images/services/skincare.jpg',
    nails: '/images/services/nails.jpg',
    spa: '/images/services/spa.jpg',
  },
  gallery: Array.from({ length: 8 }, (_, i) => `/images/gallery/${i + 1}.jpg`),
  about: ['/images/about/1.jpg', '/images/about/2.jpg', '/images/about/3.jpg'],
  testimonials: Array.from({ length: 4 }, (_, i) => `/images/testimonials/${i + 1}.jpg`),
  products: Array.from({ length: 4 }, (_, i) => `/images/products/${i + 1}.jpg`),
  membership: ['/images/membership/1.jpg', '/images/membership/2.jpg', '/images/membership/3.jpg'],
  branches: ['/images/branches/1.jpg', '/images/branches/2.jpg', '/images/branches/3.jpg'],
  offer: '/images/offer.jpg',
  booking: '/images/booking.jpg',
  beforeAfter: {
    before: '/images/before-after/before.jpg',
    after: '/images/before-after/after.jpg',
  },
  stylists: ['/images/stylists/1.jpg', '/images/stylists/2.jpg', '/images/stylists/3.jpg'],
  reels: Array.from({ length: 4 }, (_, i) => `/images/reels/${i + 1}.jpg`),
};
