import { FormOption } from 'src/app/shared/models/form-option.model';

export const skinAppearanceOptions = [
  new FormOption('Diaphoresis'),
  new FormOption('Pallor'),
  new FormOption('Poor turgor'),
  new FormOption('Cool'),
  new FormOption('Modeling'),
  new FormOption('Jaundice'),
];

export const stagingOptions = [
  new FormOption('Stage One'),
  new FormOption('Stage Two'),
  new FormOption('Stage Three'),
  new FormOption('Stage Four'),
  new FormOption('Unstageable'),
];

export const careOptions = [
  new FormOption('ABD'),
  new FormOption('Gauze'),
  new FormOption('Wet to dry dressing change'),
  new FormOption('Pharmaceutical agent (See MAR)'),
  new FormOption('Steri strips'),
  new FormOption('Staples'),
  new FormOption('Well Approximated'),
  new FormOption('Dehiscence'),
];
