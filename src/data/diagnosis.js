/** Symptom-based decision tree → module id */

export const SYMPTOM_CATEGORIES = [
  {
    id: 'power',
    label: 'Power & startup',
    icon: 'power',
    description: 'Won’t turn on, random shutdowns, or power port issues',
  },
  {
    id: 'sound',
    label: 'Sound quality',
    icon: 'sound',
    description: 'Distorted, muffled, uneven, or missing audio',
  },
  {
    id: 'voice',
    label: 'Voice & Alexa',
    icon: 'voice',
    description: 'Alexa can’t hear you, or doesn’t respond',
  },
  {
    id: 'controls',
    label: 'Buttons & touch',
    icon: 'controls',
    description: 'Volume, mute, or action buttons not working',
  },
  {
    id: 'physical',
    label: 'Physical damage',
    icon: 'physical',
    description: 'Cracks, loose parts, rattling, or fit problems',
  },
];

export const FOLLOW_UP = {
  power: {
    question: 'What best describes the power issue?',
    options: [
      {
        id: 'no-power',
        label: 'No lights or sound at all when plugged in',
        module: 'power-base',
        confidence: 'high',
        reason:
          'Total loss of power usually originates in the Power & Waveguide Base — power delivery, connector, or internal regulation.',
      },
      {
        id: 'intermittent',
        label: 'Turns on sometimes, or cuts out when moved',
        module: 'power-base',
        confidence: 'high',
        reason:
          'Intermittent power often indicates a loose base connector or faulty power path in the foundation module.',
      },
      {
        id: 'powers-no-audio',
        label: 'Powers on (lights OK) but no sound output',
        module: 'button-module',
        secondary: 'speaker-unit',
        confidence: 'medium',
        reason:
          'If power is present but audio fails, the Button Module (processing) is the most likely cause. No output after replacing it may indicate the Speaker Unit.',
      },
    ],
  },
  sound: {
    question: 'How does the sound problem show up?',
    options: [
      {
        id: 'high-pitch',
        label: 'High-pitched sounds sound strange, tinny, or harsh',
        module: 'power-base',
        confidence: 'high',
        reason:
          'The integrated waveguide in the Power & Waveguide Base directs and stabilises treble frequencies. Faulty high-pitch output points to this bottom module.',
      },
      {
        id: 'muffled',
        label: 'Muffled or dull — lacks clarity',
        module: 'speaker-unit',
        confidence: 'high',
        reason:
          'The Speaker Unit distributes sound energy evenly across the shell. A faulty unit causes muffled or dull output.',
      },
      {
        id: 'uneven-direction',
        label: 'Louder on one side, or poor directionality',
        module: 'speaker-unit',
        secondary: 'outer-shell',
        confidence: 'medium',
        reason:
          'Uneven dispersion points to the Speaker Unit or perforated Outer Shell blocking airflow.',
      },
      {
        id: 'distorted-bass',
        label: 'Distorted bass or rumbling at volume',
        module: 'speaker-unit',
        secondary: 'power-base',
        confidence: 'medium',
        reason:
          'Low-frequency balance is shaped by the Speaker Unit and base waveguide. Start with the Speaker Unit (second from bottom in the exploded view).',
      },
      {
        id: 'no-sound-at-all',
        label: 'No sound at all (device appears on)',
        module: 'button-module',
        secondary: 'speaker-unit',
        confidence: 'high',
        reason:
          'When the device is powered but silent, check the Button Module (processing) first, then the Speaker Unit.',
      },
    ],
  },
  voice: {
    question: 'Which voice issue matches your experience?',
    options: [
      {
        id: 'no-hear',
        label: 'Alexa doesn’t respond when I speak',
        module: 'button-module',
        confidence: 'high',
        reason:
          'Microphones live in the Button Module (second from the top in the exploded view). If Alexa can’t hear you, replace this unit first.',
      },
      {
        id: 'hear-wrong',
        label: 'Mishears commands often, but buttons work',
        module: 'button-module',
        confidence: 'high',
        reason:
          'Consistent misrecognition typically indicates microphone or processing faults on the Button Module PCB.',
      },
      {
        id: 'alexa-offline',
        label: 'Shows offline in the Alexa app',
        module: 'button-module',
        secondary: 'power-base',
        confidence: 'medium',
        reason:
          'Connectivity is handled by the Button Module. Verify power via the Power & Waveguide Base if the module was recently swapped.',
      },
    ],
  },
  controls: {
    question: 'Which controls are affected?',
    options: [
      {
        id: 'all-buttons',
        label: 'None of the top buttons respond',
        module: 'button-module',
        confidence: 'high',
        reason:
          'All tactile controls and their PCB traces are part of the replaceable Button Module (second from the top).',
      },
      {
        id: 'some-buttons',
        label: 'Only some buttons work (e.g. volume but not mute)',
        module: 'button-module',
        confidence: 'high',
        reason:
          'Partial button failure indicates a localized fault on the Button Module assembly.',
      },
      {
        id: 'stuck-mute',
        label: 'Mute LED on but mic seems active (or vice versa)',
        module: 'button-module',
        confidence: 'high',
        reason:
          'Mute state is controlled entirely by the Button Module hardware.',
      },
    ],
  },
  physical: {
    question: 'What kind of physical problem do you see?',
    options: [
      {
        id: 'shell-damage',
        label: 'Cracks, dents, or broken perforations on the exterior',
        module: 'outer-shell',
        confidence: 'high',
        reason:
          'Cosmetic and structural damage to the perforated housing is resolved by replacing the Outer Shell (topmost module in the exploded view).',
      },
      {
        id: 'shell-loose',
        label: 'Outer cover loose, misaligned, or won’t seat',
        module: 'outer-shell',
        confidence: 'high',
        reason:
          'Alignment and fit of the user-facing housing are functions of the Outer Shell module.',
      },
      {
        id: 'top-disc',
        label: 'Top control disc cracked, warped, or won’t sit flat',
        module: 'button-module',
        confidence: 'high',
        reason:
          'The thin disc below the Outer Shell is the Button Module — replace it if physically damaged.',
      },
      {
        id: 'speaker-cylinder',
        label: 'Middle section loose, damaged, or misaligned',
        module: 'speaker-unit',
        confidence: 'high',
        reason:
          'The black cylinder in the stack is the Speaker Unit (second from the bottom). Replace it if damaged or loose.',
      },
      {
        id: 'base-loose',
        label: 'Whole unit wobbles, or base separates from stack',
        module: 'power-base',
        confidence: 'high',
        reason:
          'Structural foundation and alignment features are built into the Power & Waveguide Base (bottom module).',
      },
      {
        id: 'rattle',
        label: 'Rattling inside when shaken (no visible exterior damage)',
        module: 'outer-shell',
        secondary: 'speaker-unit',
        confidence: 'low',
        reason:
          'Internal rattling may be a loose Outer Shell fit or the Speaker Unit unseated on the base. Remove the shell first to inspect.',
      },
    ],
  },
};
