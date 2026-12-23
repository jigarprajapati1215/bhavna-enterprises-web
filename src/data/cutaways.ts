export type CutKey = 'oring' | 'oilseal' | 'useal' | 'wiper' | 'star';

export interface Cutaway {
  key: CutKey;
  name: string;
  subtitle: string;
  points: string[];
  /** Product category this clip belongs to. */
  slug: string;
  video: string;
  poster: string;
  /** Accessible description of the clip. */
  label: string;
}

export const CUTAWAYS: Cutaway[] = [
  {
    key: 'oring',
    name: 'O-Ring',
    subtitle: 'Squeezed in a groove',
    points: [
      'The O-ring sits in a groove that is slightly smaller than its cross-section.',
      'Closing the cover squeezes the ring by about 15–25 %, creating a sealing line at the top and bottom.',
      'Fluid pressure pushes the ring against the low-pressure side, so the seal tightens as pressure rises.',
    ],
    slug: 'o-ring',
    video: '/videos/cutaway-oring.mp4',
    poster: '/videos/cutaway-oring-poster.jpg',
    label: 'Animated cut-away of an O-ring squeezed in the groove between two pipe flanges',
  },
  {
    key: 'oilseal',
    name: 'Oil Seal',
    subtitle: 'Spring-loaded lip on a rotating shaft',
    points: [
      'The garter spring keeps the sealing lip in contact with the shaft as the rubber wears.',
      'The lip faces the oil side; a thin film of oil lubricates it while the oil is held back.',
      'A second dust lip keeps dirt and water out on the air side.',
    ],
    slug: 'oil-seal',
    video: '/videos/cutaway-oilseal.mp4',
    poster: '/videos/cutaway-oilseal-poster.jpg',
    label:
      'Animated cut-away of a spring-loaded oil seal on a rotating shaft, keeping oil in and dust out',
  },
  {
    key: 'useal',
    name: 'U Seal',
    subtitle: 'Pressure-energised lips',
    points: [
      'The U-shaped profile opens towards the pressure side.',
      'Fluid enters the U and pushes both lips outwards against the rod and the cylinder bore.',
      'The higher the pressure, the harder the lips press — ideal for hydraulic cylinders.',
    ],
    slug: 'hydraulic-pneumatic-seal',
    video: '/videos/cutaway-useal.mp4',
    poster: '/videos/cutaway-useal-poster.jpg',
    label: 'Animated cut-away of PU U seals on a hydraulic piston, with pressure opening the lips',
  },
  {
    key: 'wiper',
    name: 'Wiper',
    subtitle: 'Scrapes dirt off the rod',
    points: [
      'The wiper sits at the outer end of the cylinder, ahead of the rod seal.',
      'As the rod retracts, the angled lip scrapes mud, dust and water off the rod surface.',
      'This keeps abrasive dirt away from the rod seal and gland, so the cylinder lasts longer.',
    ],
    slug: 'hydraulic-pneumatic-seal',
    video: '/videos/cutaway-wiper.mp4',
    poster: '/videos/cutaway-wiper-poster.jpg',
    label:
      'Animated cut-away of a PU wiper scraping mud and dust off a cylinder rod as it retracts',
  },
  {
    key: 'star',
    name: 'Star Coupling',
    subtitle: 'Rubber star between two metal hubs',
    points: [
      'The rubber star sits between the jaws of the two coupling hubs, one on each shaft.',
      'As the motor turns, the jaws press on the star arms and pass the drive to the second shaft.',
      'The rubber absorbs shocks and vibration, and takes up small misalignment between the shafts.',
    ],
    slug: 'star-coupling',
    video: '/videos/cutaway-star.mp4',
    poster: '/videos/cutaway-star-poster.jpg',
    label:
      'Animated view of a rubber star fitting between two coupling hubs and turning with the shafts',
  },
];
