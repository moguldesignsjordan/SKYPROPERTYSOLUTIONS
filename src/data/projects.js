// Real jobsite photography from Sky Property Solutions. Every entry needs a
// descriptive alt. These double as the gallery captions and as SEO text.

export const CATEGORIES = [
  { id: 'all', label: 'All Work' },
  { id: 'bathrooms', label: 'Bathrooms' },
  { id: 'showers', label: 'Tile & Showers' },
  { id: 'kitchens', label: 'Kitchens' },
];

export const projects = [
  {
    src: '/work/master-bath-hex-shower.jpeg',
    width: 1050,
    height: 1400,
    category: ['bathrooms', 'showers'],
    title: 'Hex-Tile Walk-In Shower',
    caption: 'Custom hex marble tile, granite bench and curb, brushed nickel body sprays.',
    alt: 'Walk-in shower finished in large grey hexagon marble tile with a granite bench, rain head and body sprays',
  },
  {
    src: '/work/master-bath-tub-shower.jpeg',
    width: 1400,
    height: 1050,
    category: ['bathrooms', 'showers'],
    title: 'Master Bath Suite',
    caption: 'Freestanding soaking tub, floor-mount filler and a curbless tile shower.',
    alt: 'Master bathroom with a white freestanding soaking tub beside a grey hexagon tile walk-in shower',
  },
  {
    src: '/work/double-vanity-granite.jpeg',
    width: 1400,
    height: 1050,
    category: ['bathrooms'],
    title: 'Floating Double Vanity',
    caption: 'Wall-mount double vanity, granite top, backlit LED mirrors.',
    alt: 'Floating grey double vanity with granite countertop and two backlit LED mirrors',
  },
  {
    src: '/work/white-tile-shower-bench.jpeg',
    width: 1050,
    height: 1400,
    category: ['showers', 'bathrooms'],
    title: 'Linear Tile Shower',
    caption: 'Stacked linear tile, penny-round floor, built-in bench and linear drain.',
    alt: 'Shower finished in white linear tile with a penny-round mosaic floor, tiled bench and linear drain',
  },
  {
    src: '/work/frameless-glass-shower.jpeg',
    width: 1050,
    height: 1400,
    category: ['showers'],
    title: 'Frameless Glass Enclosure',
    caption: 'Matte black sliding glass, rain head plus six-jet body spray system.',
    alt: 'Frameless sliding glass shower enclosure with matte black hardware and a six-jet body spray system',
  },
  {
    src: '/work/master-bath-wide-night.jpeg',
    width: 1400,
    height: 1050,
    category: ['bathrooms'],
    title: 'Full Bath Gut & Rebuild',
    caption: 'Slate floor tile, wainscot band and granite-topped vanity.',
    alt: 'Wide view of a remodeled master bathroom with slate floor tile, tiled wainscot and a granite vanity',
  },
  {
    src: '/work/tub-surround-marble-accent.jpeg',
    width: 1050,
    height: 1400,
    category: ['bathrooms', 'showers'],
    title: 'Tub & Shower Surround',
    caption: 'Full-height surround with a marble accent column and recessed niches.',
    alt: 'Bathtub shower surround in large format tile with a marble accent column and recessed niche',
  },
  {
    src: '/work/kitchen-olive-quartz.jpeg',
    width: 1050,
    height: 1400,
    category: ['kitchens'],
    title: 'Full Kitchen Remodel',
    caption: 'Custom cabinetry, quartz counters and backsplash, new island and LVP flooring.',
    alt: 'Remodeled kitchen with olive green cabinetry, white quartz countertops and backsplash, island and wood-look flooring',
  },
  {
    src: '/work/master-bath-after.jpeg',
    width: 1400,
    height: 1050,
    category: ['bathrooms', 'showers'],
    title: 'Master Bath, Completed',
    caption: 'The finished result of the gut renovation shown in our before & after.',
    alt: 'Completed master bathroom with freestanding tub and hexagon tile walk-in shower',
  },
];

// Paired shots of the same master bathroom, used by the comparison slider.
export const beforeAfter = {
  before: {
    src: '/work/master-bath-before.jpeg',
    alt: 'Dated master bathroom before renovation with a corner jacuzzi tub, white square tile and torn-up flooring',
  },
  after: {
    src: '/work/master-bath-after.jpeg',
    alt: 'The same master bathroom after renovation with a freestanding tub and hexagon tile walk-in shower',
  },
  title: 'Master Bath Gut Renovation',
  scope: 'Full demo, new plumbing rough-in, curbless tile shower, freestanding tub, slate floor and a floating double vanity.',
};

// Process imagery: the honest middle of the job.
export const processShots = {
  demo: {
    src: '/work/bath-demo-rough-in.jpeg',
    alt: 'Bathroom stripped to the studs with new framing, insulation and cement board underlayment',
  },
  dated: {
    src: '/work/dated-bath-before.jpeg',
    alt: 'Dated bathroom with teal walls and original white tile before remodeling',
  },
};
