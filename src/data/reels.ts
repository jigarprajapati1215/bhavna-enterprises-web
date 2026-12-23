export interface Reel {
  id: string;
  image: string;
  tag: string;
  title: string;
  caption: string;
}

// Promo reel cards. Each card opens the @bhavnagrp Instagram profile.
export const REELS: Reel[] = [
  {
    id: 'oil-seals',
    image: '/images/reel-1.jpg',
    tag: 'Product reel',
    title: 'Oil seals, ready for dispatch',
    caption: 'Spring-loaded rotary shaft seals in NBR, Viton and PTFE lip — 35 × 52 × 7 and hundreds of sizes.',
  },
  {
    id: 'shop-floor',
    image: '/images/reel-2.jpg',
    tag: 'Inside the shop',
    title: 'Moulding at Bhavna Polymers',
    caption: 'A look at the moulding floor where custom sizes are pressed to your sample or drawing.',
  },
  {
    id: 'hydraulic',
    image: '/images/reel-3.jpg',
    tag: 'Hydraulic',
    title: 'PU U seals and wipers',
    caption: 'Polyurethane U cups, wipers and rod seals for excavator and loader cylinders.',
  },
  {
    id: 'dispatch',
    image: '/images/reel-4.jpg',
    tag: 'Dispatch',
    title: 'Packed and ready',
    caption: 'Orders packed for courier and transport across Gujarat and India.',
  },
  {
    id: 'couplings',
    image: '/images/reel-5.jpg',
    tag: 'Couplings',
    title: 'Star coupling spiders',
    caption: 'Elastomer spiders for pumps, compressors and gearboxes — in the hardness you need.',
  },
  {
    id: 'measure',
    image: '/images/reel-6.jpg',
    tag: 'How to measure',
    title: 'Measure your seal in 30 seconds',
    caption: 'ID, OD and width — how to note a size before sending a photo on WhatsApp.',
  },
];