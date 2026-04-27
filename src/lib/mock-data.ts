import type { Product } from './types';

export const mockProducts: Product[] = [
  // Protection: Cases
  {
    id: 'case-01',
    name: 'Stealth Armor Case for iPhone 15',
    description: 'Experience the ultimate fusion of style and protection with our Stealth Armor Case. Engineered with a dual-layer design, it features a shock-absorbent TPU interior and a rugged polycarbonate exterior. The slim profile maintains your phone\'s sleek look, while the enhanced grip ensures it stays securely in your hand. Meets military-grade drop-test standards (MIL-STD 810G).',
    price: 2499.00,
    category: 'Apple',
    type: 'Cases',
    imageUrl: 'https://picsum.photos/seed/case-01/600/600',
    imageHint: 'black phone case',
    ratingText: 'Rated 4.8 Stars',
    images: [
      'https://picsum.photos/seed/case-01-a/600/600',
      'https://picsum.photos/seed/case-01-b/600/600',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    specifications: [
      { name: 'Material', value: 'Polycarbonate, TPU' },
      { name: 'Compatibility', value: 'iPhone 15' },
      { name: 'Drop Protection', value: '6 ft' },
      { name: 'Wireless Charging', value: 'Compatible' },
    ],
    offer: 'Launch Offer: 20% Off',
    coupon: 'NEW20',
  },
  {
    id: 'case-02',
    name: 'Crystal Clear Case for Samsung S24',
    description: 'Showcase the original beauty of your Samsung Galaxy S24 with our Crystal Clear Case. Made from anti-yellowing materials, this case offers long-lasting clarity and protection against scratches and minor drops. Its lightweight design adds minimal bulk, making it perfect for everyday use.',
    price: 1899.00,
    category: 'Samsung',
    type: 'Cases',
    imageUrl: 'https://picsum.photos/seed/case-02/600/600',
    imageHint: 'clear phone case',
    ratingText: 'Rated 4.5 Stars',
    specifications: [
      { name: 'Material', value: 'TPU, Acrylic' },
      { name: 'Compatibility', value: 'Samsung Galaxy S24' },
      { name: 'Feature', value: 'Anti-Yellowing' },
    ],
  },
  {
    id: 'case-03',
    name: 'Google Pixel Fold Wallet Case',
    description: 'A sophisticated and functional wallet case for your Google Pixel Fold. Crafted from premium vegan leather, it features three card slots and a cash pocket, combining your wallet and phone into one sleek package. The magnetic clasp keeps everything secure.',
    price: 3200.00,
    category: 'Google',
    type: 'Cases',
    imageUrl: 'https://picsum.photos/seed/case-03/600/600',
    imageHint: 'leather wallet case',
    ratingText: 'Rated 4.9 Stars',
    specifications: [
        { name: 'Material', value: 'Vegan Leather, TPU' },
        { name: 'Compatibility', value: 'Google Pixel Fold' },
        { name: 'Features', value: '3 Card Slots, 1 Cash Pocket' },
    ],
    coupon: 'LUXE15'
  },
    {
    id: 'case-04',
    name: 'OnePlus Red Carbon Bumper Case',
    description: 'The iconic OnePlus bumper case, now with a carbon fiber finish. This case provides a snug fit and robust protection without compromising on style. The textured finish enhances grip and resists fingerprints.',
    price: 2999.00,
    category: 'OnePlus',
    type: 'Cases',
    imageUrl: 'https://picsum.photos/seed/case-04/600/600',
    imageHint: 'carbon fiber case',
    ratingText: 'Rated 4.7 Stars',
    specifications: [
        { name: 'Material', value: 'Aramid Fiber, TPU' },
        { name: 'Compatibility', value: 'OnePlus 12' },
    ],
  },

  // Protection: Tempered Glasses
  {
    id: 'glass-01',
    name: '9H Privacy Tempered Glass',
    description: 'Keep your screen safe from prying eyes and scratches with our 9H Privacy Tempered Glass. It features a two-way privacy filter that makes the screen visible only to the person directly in front of it. The oleophobic coating resists fingerprints and smudges.',
    price: 999.00,
    category: 'Apple',
    type: 'Tempered Glasses',
    imageUrl: 'https://picsum.photos/seed/glass-01/600/600',
    imageHint: 'screen protector',
    ratingText: 'Rated 4.6 Stars',
    specifications: [
        { name: 'Hardness', value: '9H' },
        { name: 'Feature', value: '2-Way Privacy Filter' },
    ],
  },

  // Sound: TWS
  {
    id: 'tws-01',
    name: 'JusttBuds Pro',
    description: 'Immerse yourself in pure sound with JusttBuds Pro. Featuring Active Noise Cancellation, a transparency mode, and up to 24 hours of total battery life with the charging case. The custom-tuned drivers deliver rich bass and crystal-clear highs for an unparalleled audio experience.',
    price: 4999.00,
    category: 'JusttCase Audio',
    type: 'TWS',
    imageUrl: 'https://picsum.photos/seed/tws-01/600/600',
    imageHint: 'wireless earbuds',
    ratingText: 'Rated 4.8 Stars',
    specifications: [
        { name: 'Feature', value: 'Active Noise Cancellation' },
        { name: 'Playtime', value: 'Up to 24 hours' },
        { name: 'Connectivity', value: 'Bluetooth 5.3' },
    ],
    offer: 'Introductory Price'
  },
    {
    id: 'tws-02',
    name: 'JusttBuds Lite',
    description: 'Enjoy great sound and a comfortable fit with JusttBuds Lite. These earbuds are perfect for your daily commute, workouts, and calls. With up to 20 hours of battery life and a compact design, they are your perfect audio companion.',
    price: 2499.00,
    category: 'JusttCase Audio',
    type: 'TWS',
    imageUrl: 'https://picsum.photos/seed/tws-02/600/600',
    imageHint: 'white earbuds',
    ratingText: 'Rated 4.5 Stars',
    specifications: [
        { name: 'Playtime', value: 'Up to 20 hours' },
        { name: 'Connectivity', value: 'Bluetooth 5.2' },
    ],
  },


  // Sound: Speakers
  {
    id: 'speaker-01',
    name: 'JusttBox Blast',
    description: 'Bring the party anywhere with the JusttBox Blast. This portable Bluetooth speaker delivers powerful stereo sound and a deep bass. It\'s IPX7 waterproof, so you can take it to the beach or pool without worry. A built-in power bank keeps your devices charged.',
    price: 7999.00,
    category: 'JusttCase Audio',
    type: 'Speakers',
    imageUrl: 'https://picsum.photos/seed/speaker-01/600/600',
    imageHint: 'bluetooth speaker',
    ratingText: 'Rated 4.9 Stars',
    specifications: [
        { name: 'Feature', value: 'IPX7 Waterproof' },
        { name: 'Playtime', value: 'Up to 15 hours' },
        { name: 'Output Power', value: '40W RMS' },
    ],
  },
  
  // Gadgets
  {
    id: 'gadget-01',
    name: '3-in-1 MagSafe Charging Station',
    description: 'Declutter your desk with this sleek 3-in-1 charging station. Simultaneously charge your iPhone, Apple Watch, and AirPods. The modern design complements any space, and the MagSafe connection provides a secure and efficient charge for your iPhone.',
    price: 5500.00,
    category: 'Charging',
    type: 'Gadgets',
    imageUrl: 'https://picsum.photos/seed/gadget-01/600/600',
    imageHint: 'charging station',
    ratingText: 'Rated 4.7 Stars',
    specifications: [
        { name: 'Compatibility', value: 'iPhone 12+, Apple Watch, AirPods' },
        { name: 'Feature', value: 'MagSafe Compatible' },
    ],
  },
  {
    id: 'gadget-02',
    name: 'Portable Power Bank 10000mAh',
    description: 'Never run out of battery on the go. This slim and lightweight 10000mAh power bank can charge your smartphone up to two times. It features both USB-A and USB-C ports for wide compatibility.',
    price: 1999.00,
    category: 'Charging',
    type: 'Gadgets',
    imageUrl: 'https://picsum.photos/seed/gadget-02/600/600',
    imageHint: 'power bank',
    ratingText: 'Rated 4.6 Stars',
    specifications: [
        { name: 'Capacity', value: '10000mAh' },
        { name: 'Ports', value: 'USB-A, USB-C' },
    ],
    offer: 'Best Seller'
  },
  {
    id: 'gadget-03',
    name: 'JusttCase Smart Tag',
    description: 'Keep track of your belongings with the JusttCase Smart Tag. Attach it to your keys, bag, or wallet and locate them easily with your phone. Works seamlessly with the Find My network.',
    price: 1500.00,
    category: 'Accessories',
    type: 'Gadgets',
    imageUrl: 'https://picsum.photos/seed/gadget-03/600/600',
    imageHint: 'smart tag',
    ratingText: 'Rated 4.5 Stars',
    specifications: [
        { name: 'Compatibility', value: 'iOS Find My Network' },
        { name: 'Battery', value: 'CR2032 (1-year)' },
    ],
  },
  {
    id: 'gadget-04',
    name: 'Car Vent Phone Mount',
    description: 'A sturdy and reliable car mount for your smartphone. The adjustable grip fits most phones, and the 360-degree rotation allows for optimal viewing angles. Easy to install on any car vent.',
    price: 899.00,
    category: 'Accessories',
    type: 'Gadgets',
    imageUrl: 'https://picsum.photos/seed/gadget-04/600/600',
    imageHint: 'car phone mount',
    ratingText: 'Rated 4.4 Stars',
    specifications: [
        { name: 'Feature', value: '360-degree rotation' },
    ],
  },
];
