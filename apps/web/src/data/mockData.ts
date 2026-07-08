import type { CategoryCard, ProductCard } from '../types';
import card1 from '../img/card1.webp';
import card2 from '../img/card2.webp'; 
import card3 from '../img/card3.jfif';
import card4 from '../img/card4.jfif';
import ruby from '../img/Ruby.jfif';
import emerald from '../img/Emerald.jfif'
import blues from '../img/BlueS.jfif'
import yellows from '../img/YellowS.jfif'
import pearls from '../img/pearls.webp'
import corals from '../img/coral.jfif'
import hessonites from '../img/Hessonite.jfif'
import cats from '../img/CatsEye.jfif'
import insta1 from '../img/insta1.webp'
import insta2 from '../img/insta2.webp'
import insta3 from '../img/insta3.webp'
import insta4 from '../img/insta4.webp'

export const gemstoneCategories: CategoryCard[] = [
  { name: 'Ruby', description: 'A classic stone for vitality, confidence, and authority.', image: ruby, itemCount: 45 },
  { name: 'Emerald', description: 'Elegant green brilliance associated with intellect and harmony.', image: emerald, itemCount: 22 },
  { name: 'Blue Sapphire', description: 'Deep celestial tones for discipline, clarity, and protection.', image: blues, itemCount: 38 },
  { name: 'Yellow Sapphire', description: 'Warm golden radiance for prosperity and auspicious energy.', image: yellows, itemCount: 29 },
  { name: 'Pearl', description: 'A refined organic treasure for calm and purity.', image: pearls, itemCount: 18 },
  { name: 'Coral', description: 'Bold and energetic for grounding and courage.', image: corals, itemCount: 16 },
  { name: 'Hessonite', description: 'Rare earthy warmth with a distinctive collector appeal.', image: hessonites, itemCount: 12 },
  { name: "Cat's Eye", description: 'Distinctive optical character with a premium mystique.', image: cats, itemCount: 9 },
  { name: 'Diamond', description: 'Timeless brilliance for engagement, investment, and elegance.', image: card1, itemCount: 56 },
  { name: 'Moissanite', description: 'High-fire luxury alternative with modern appeal.', image: card2, itemCount: 14 },
  { name: 'Opal', description: 'Color-play gemstone for collectors and statement jewelry.', image: card3, itemCount: 11 },
  { name: 'Topaz', description: 'Bright and versatile gemstone with wide appeal.', image: card4, itemCount: 19 }
];

export const featuredProducts: ProductCard[] = [
  { id: '1', title: 'Certified Burmese Ruby', slug: 'certified-burmese-ruby', category: 'Ruby', price: 128000, salePrice: 119500, caratWeight: 5.21, origin: 'Myanmar', certificationStatus: 'Verified', image: card1, badge: 'Best Seller', stock: 5 },
  { id: '2', title: 'Fine Zambian Emerald', slug: 'fine-zambian-emerald', category: 'Emerald', price: 86400, caratWeight: 4.8, origin: 'Zambia', certificationStatus: 'Verified', image: card2, badge: 'Featured', stock: 3 },
  { id: '3', title: 'Royal Blue Sapphire', slug: 'royal-blue-sapphire', category: 'Blue Sapphire', price: 152500, salePrice: 141900, caratWeight: 6.15, origin: 'Sri Lanka', certificationStatus: 'Verified', image: card3, badge: 'New Arrival', stock: 2 },
  { id: '4', title: 'Golden Yellow Sapphire', slug: 'golden-yellow-sapphire', category: 'Yellow Sapphire', price: 97500, caratWeight: 5.42, origin: 'Thailand', certificationStatus: 'Verified', image: card4, badge: 'Certified', stock: 4 }
];

export const testimonials = [
  { name: 'Neha Mehta', text: 'Beautifully curated gemstones with transparent certification. The luxury presentation matches the quality.', role: 'Collector' },
  { name: 'Aman Shah', text: 'The wholesale process is fast, professional, and very responsive. Ideal for repeat bulk buying.', role: 'Dealer' },
  { name: 'Dr. Ravi Iyer', text: 'The astrology recommendation flow is practical and client-friendly. Great premium experience.', role: 'Astrology Consultant' }
];

export const trustBadges = [
  'Certified Gemstones',
  'Worldwide Shipping',
  'Secure Payments',
  'Expert Consultation',
  'Authenticity Guarantee'
];

export const worldwideShipping = [
  { country: 'USA', delivery: '3-6 business days' },
  { country: 'UK', delivery: '3-5 business days' },
  { country: 'Europe', delivery: '4-7 business days' },
  { country: 'UAE', delivery: '2-4 business days' },
  { country: 'Australia', delivery: '5-8 business days' },
  { country: 'Canada', delivery: '4-7 business days' }
]

export const faqItems = [
  {
    question: 'Are all gemstones certified?',
    answer: 'Yes. Every core gemstone is paired with certificate details and verification support before checkout.'
  },
  {
    question: 'Do you ship internationally?',
    answer: 'We ship to major international markets with insured, trackable delivery options and premium packaging.'
  },
  {
    question: 'Can wholesalers request bulk pricing?',
    answer: 'Yes. Dealers can submit RFQs, request wholesale pricing, and manage recurring sourcing needs.'
  }
];

export const instagramGallery = [
  insta1,insta2,insta3,insta4
];

export const blogPosts = [
  { title: 'How to Verify a Natural Gemstone', category: 'Education', readTime: '5 min' },
  { title: 'Ruby, Emerald, and Sapphire Buying Guide', category: 'Buying Guide', readTime: '7 min' },
  { title: 'Wholesale Gemstone Procurement for Dealers', category: 'Wholesale', readTime: '6 min' }
];
