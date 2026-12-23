export const MODULES = {
  'outer-shell': {
    id: 'outer-shell',
    name: 'Outer Shell',
    shortName: 'Outer Shell',
    color: '#e8e6e3',
    description:
      'Perforated acoustic housing that shapes sound dispersion and forms the primary user-facing aesthetic. Provides structural containment for all internal modules.',
    image: '/images/exploded-view-cutout.png',
    productImage: '/images/product-angled.png',
    thumb: '/images/shop-outer-shell-cutout.png',
    replacementSteps: [
      'Unplug the speaker and place it on a flat surface.',
      'Remove the Button Module disc from the top of the stack.',
      'Gently pull the Outer Shell upward — it slides off the internal stack.',
      'Align the replacement shell over the Speaker Unit and press down until seated.',
      'Reassemble the Button Module and power on to test.',
    ],
    highlight: { top: '2.4%', height: '38.8%' },
  },
  'button-module': {
    id: 'button-module',
    name: 'Button Module',
    shortName: 'Button Module',
    color: '#2a2a2e',
    description:
      'Self-contained PCB assembly integrating tactile buttons, microphones, and processing hardware. Designed as a fully replaceable user-serviceable unit.',
    image: '/images/exploded-view-cutout.png',
    productImage: '/images/product-controls.png',
    thumb: '/images/shop-button-module-cutout.png',
    replacementSteps: [
      'Unplug the speaker and remove the Outer Shell.',
      'Lift the Button Module disc straight up from the stack.',
      'Seat the replacement module centrally on the Speaker Unit.',
      'Replace the Outer Shell and power on.',
      'Hold the action button for 8 seconds to re-run Alexa setup if needed.',
    ],
    highlight: { top: '41.8%', height: '7.6%' },
  },
  'speaker-unit': {
    id: 'speaker-unit',
    name: 'Speaker Unit',
    shortName: 'Speaker Unit',
    color: '#1f1f22',
    description:
      'Controls airflow and smooths acoustic output by distributing sound energy evenly across the shell.',
    image: '/images/exploded-view-cutout.png',
    productImage: '/images/product-angled.png',
    thumb: '/images/shop-speaker-unit-cutout.png',
    replacementSteps: [
      'Unplug the speaker.',
      'Remove the Outer Shell and Button Module from the top.',
      'Lift the Speaker Unit cylinder off the Power & Waveguide Base.',
      'Align the replacement unit on the base pillars until it seats firmly.',
      'Reassemble top modules and play audio at low volume to confirm even output.',
    ],
    highlight: { top: '52.6%', height: '24.4%' },
  },
  'power-base': {
    id: 'power-base',
    name: 'Power & Waveguide Base',
    shortName: 'Power Base',
    color: '#1a1a1c',
    description:
      'Structural foundation incorporating power delivery, alignment features, and an integrated waveguide to direct and stabilise sound output.',
    image: '/images/exploded-view-cutout.png',
    productImage: '/images/product-angled.png',
    thumb: '/images/shop-power-base-cutout.png',
    replacementSteps: [
      'Unplug the power cable.',
      'Remove the Outer Shell, Button Module, and Speaker Unit from the top.',
      'Twist the base counter-clockwise 15° and lift off (alignment bayonet).',
      'Set the replacement base on your surface and stack modules from bottom up.',
      'Reconnect power and verify the status indicator before full reassembly.',
    ],
    highlight: { top: '77.8%', height: '19.8%' },
  },
};

/** Top to bottom in exploded view */
export const MODULE_ORDER = [
  'outer-shell',
  'button-module',
  'speaker-unit',
  'power-base',
];
