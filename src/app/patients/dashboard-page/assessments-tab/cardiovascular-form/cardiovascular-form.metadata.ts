import { FormOption } from 'src/app/shared/models/form-option.model';

export const heartTonesOptions = [
  new FormOption('Murmur'),
  new FormOption('Gallup'),
  new FormOption('WNL'),
];

export const rhythmOptions = [
  new FormOption('Atrial Fibrillation'),
  new FormOption("PVC's"),
  new FormOption("PAC's"),
  new FormOption('SVT'),
  new FormOption('Atrial Flutter'),
  new FormOption('Other'),
  new FormOption('NSR'),
];

export const pittingEdemaOptions = [
  new FormOption('1+'),
  new FormOption('2+'),
  new FormOption('3+'),
  new FormOption('4+'),
  new FormOption('WNL'),
];

export const generalizedPerfusionOptions = [
  new FormOption('Cold'),
  new FormOption('Pale'),
  new FormOption('Cyanotic'),
  new FormOption('Palpitations'),
  new FormOption('WNL'),
];

export const extremityOptions = [
  new FormOption('RUE'),
  new FormOption('RLE'),
  new FormOption('LUE'),
  new FormOption('LLE'),
];

export const pulseOptions = [
  new FormOption('+3 strong'),
  new FormOption('+2 normal'),
  new FormOption('+1 weak, thready'),
  new FormOption('0 absent'),
];
