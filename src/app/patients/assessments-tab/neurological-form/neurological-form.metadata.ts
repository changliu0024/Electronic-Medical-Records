import { FormOption } from 'src/app/shared/models/form-option.model';

export const locOptions = [
  new FormOption('Lethargic'),
  new FormOption('Somnolent'),
  new FormOption('WNL'),
];

export const orientationOptions = [
  new FormOption('NOT TO person', 'person'),
  new FormOption('NOT TO place', 'place'),
  new FormOption('NOT TO time', 'time'),
  new FormOption('NOT TO situation', 'situation'),
];

// Options for handGrips and lePushPull
export const extremityStrengthOptions = [
  new FormOption('Moderate'),
  new FormOption('Weak'),
  new FormOption('WNL'),
];
export const pupillaryResponseOptions = [
  new FormOption('Sluggish'),
  new FormOption('Absent'),
  new FormOption('WNL'),
];

export const pupillaryDilationOptions = [
  new FormOption('2mm'),
  new FormOption('4mm'),
  new FormOption('6mm'),
  new FormOption('8mm'),
];

export const sensationOptions = [
  new FormOption('Numbness'),
  new FormOption('Tingling'),
  new FormOption('Full sensation'),
];

export const tremorsOptions = [
  new FormOption('RUE', 'rue'),
  new FormOption('RLE', 'rle'),
  new FormOption('LLE', 'lle'),
  new FormOption('LUE', 'lue'),
];
