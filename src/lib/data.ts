import type { Product } from './types';

const newImageUrl = 'https://res.cloudinary.com/di9vo2r12/image/upload/q_auto/f_auto/v1776774667/WhatsApp_Image_2026-04-21_at_5.16.44_PM_ngdfad.jpg';

// The initial product data is now managed via the admin panel.
// This array is intentionally left empty.
export const products: Product[] = [
  {
    id: 'prod-1',
    name: 'Stealth Armor Case for iPhone 15 Pro',
    description: 'Experience the perfect blend of style and protection with the Stealth Armor Case. Engineered with a shock-absorbent dual-layer, this case shields your iPhone 15 Pro from drops, scratches, and daily wear and tear. Its slim profile maintains the sleek look of your device, while the matte finish provides a secure, non-slip grip. Fully compatible with wireless charging, it offers both convenience and peace of mind.',
    price: 2499.00,
    category: 'Apple',
    type: 'Cases',
    imageUrl: newImageUrl,
    imageHint: 'black iphone case',
    ratingText: 'Rated 4.8 Stars',
    specifications: [
        { name: 'Material', value: 'Polycarbonate, TPU' },
        { name: 'Compatibility', value: 'iPhone 15 Pro' },
        { name: 'Drop Protection', value: 'Military Grade 810G-516.6' },
    ],
    offer: 'Save 10%',
    coupon: 'JUST10'
  },
  {
    id: 'prod-2',
    name: 'Crystal Clear Case for Samsung S24',
    description: 'Showcase the stunning design of your Samsung Galaxy S24 with the Crystal Clear Case. Made from anti-yellowing materials, it ensures long-lasting transparency. While being incredibly slim and lightweight, it provides essential protection against scratches and minor bumps. The precise cutouts offer easy access to all ports and buttons, and it fully supports wireless charging.',
    price: 1999.00,
    category: 'Samsung',
    type: 'Cases',
    imageUrl: newImageUrl,
    imageHint: 'clear samsung case',
    ratingText: 'Rated 4.5 Stars',
    specifications: [
        { name: 'Material', value: 'TPU, Acrylic' },
        { name: 'Compatibility', value: 'Samsung Galaxy S24' },
        { name: 'Feature', value: 'Anti-yellowing' },
    ]
  },
  {
    id: 'prod-3',
    name: 'Rugged Guard for Google Pixel 8',
    description: 'For those who need maximum durability, the Rugged Guard for the Google Pixel 8 is the ultimate choice. Its multi-layered construction absorbs and disperses impact, providing superior protection from heavy drops and shocks. The textured sides enhance grip, preventing accidental slips. Despite its toughness, it remains compatible with wireless charging.',
    price: 2999.00,
    category: 'Google',
    type: 'Cases',
    imageUrl: newImageUrl,
    imageHint: 'rugged pixel case',
    ratingText: 'Rated 4.9 Stars',
     specifications: [
        { name: 'Material', value: 'Reinforced Polycarbonate, Silicone' },
        { name: 'Compatibility', value: 'Google Pixel 8' },
        { name: 'Protection', value: 'Extreme Drop Protection' },
    ],
    offer: 'Best Seller'
  },
  {
    id: 'prod-4',
    name: 'Sandstone Finish Case for OnePlus 12',
    description: 'The iconic Sandstone Finish case is back for the OnePlus 12. This case provides a unique textured grip that feels great in hand and resists fingerprints. It offers a snug fit and reliable protection from everyday bumps and scratches without adding bulk. It’s the perfect accessory for those who appreciate both form and function.',
    price: 2199.00,
    category: 'OnePlus',
    type: 'Cases',
    imageUrl: newImageUrl,
    imageHint: 'sandstone oneplus case',
    ratingText: 'Rated 4.7 Stars',
     specifications: [
        { name: 'Material', value: 'PC with Sandstone finish' },
        { name: 'Compatibility', value: 'OnePlus 12' },
        { name: 'Feature', value: 'Signature Textured Grip' },
    ]
  },
    {
    id: 'prod-5',
    name: 'Leather Folio for iPhone 15 Pro Max',
    description: 'Crafted from premium genuine leather, this folio case develops a beautiful patina over time. It features three card slots and a pocket for cash, allowing you to carry your essentials in one stylish package. The folio cover protects your screen, and a soft microfiber lining prevents scratches.',
    price: 3499.00,
    category: 'Apple',
    type: 'Cases',
    imageUrl: newImageUrl,
    imageHint: 'leather iphone case',
    ratingText: 'Rated 4.9 Stars',
    specifications: [
        { name: 'Material', value: 'Genuine Leather' },
        { name: 'Compatibility', value: 'iPhone 15 Pro Max' },
        { name: 'Feature', value: '3 Card Slots, Cash Pocket' },
    ]
  },
  {
    id: 'prod-6',
    name: 'Slim Fit Case for Samsung S24 Ultra',
    description: 'The Slim Fit case is designed for the ultimate minimalist. It adds virtually no bulk to your Samsung Galaxy S24 Ultra while protecting it from scuffs and scratches. The smooth, matte finish provides a comfortable grip and resists fingerprints, keeping your device looking pristine.',
    price: 1799.00,
    category: 'Samsung',
    type: 'Cases',
    imageUrl: newImageUrl,
    imageHint: 'slim samsung case',
    ratingText: 'Rated 4.6 Stars',
     specifications: [
        { name: 'Material', value: 'Polypropylene' },
        { name: 'Compatibility', value: 'Samsung Galaxy S24 Ultra' },
        { name: 'Feature', value: 'Ultra-thin profile' },
    ]
  },
  {
    id: 'prod-7',
    name: 'Fabric Case for Google Pixel 8 Pro',
    description: 'A unique case made from recycled materials with a soft, tactile fabric finish. It not only looks great but also provides excellent grip and protection. The raised edges protect your screen and camera, and the case is fully compatible with wireless charging.',
    price: 2599.00,
    category: 'Google',
    type: 'Cases',
    imageUrl: newImageUrl,
    imageHint: 'fabric pixel case',
    ratingText: 'Rated 4.8 Stars',
     specifications: [
        { name: 'Material', value: 'Recycled Fabric, PC' },
        { name: 'Compatibility', value: 'Google Pixel 8 Pro' },
        { name: 'Feature', value: 'Eco-friendly materials' },
    ]
  },
  {
    id: 'prod-8',
    name: 'Karbon Bumper Case for OnePlus 12R',
    description: 'The Karbon Bumper Case offers robust protection with a sleek, industrial design. The real Kevlar® fiber provides exceptional shock resistance and durability. The case wraps around the edges of your device for an enhanced grip and a secure fit, ensuring your OnePlus 12R is safe from drops.',
    price: 3199.00,
    category: 'OnePlus',
    type: 'Cases',
    imageUrl: newImageUrl,
    imageHint: 'carbon fiber oneplus case',
    ratingText: 'Rated 4.9 Stars',
     specifications: [
        { name: 'Material', value: 'Kevlar®, TPU' },
        { name: 'Compatibility', value: 'OnePlus 12R' },
        { name: 'Protection', value: 'High-Impact Resistance' },
    ],
    coupon: 'GEARUP'
  },
];
