import { FormOption } from 'src/app/shared/models/form-option.model';

export const urineColorOptions = [
  new FormOption('Yellow'),
  new FormOption('Dark Yellow'),
  new FormOption('Blood Tinged'),
  new FormOption('WNL'),
];

export const urineCharacteristicsOptions = [
  new FormOption('Cloudy'),
  new FormOption('Sediment'),
  new FormOption('Odor'),
];

export const urinaryPatternOptions = [
  new FormOption('Frequency', 'frequency'),
  new FormOption('Nocturia', 'nocturia'),
  new FormOption('Dysuria', 'dysuria'),
  new FormOption('Incontinence', 'incontinence'),
  new FormOption('Retention', 'retention'),
];
