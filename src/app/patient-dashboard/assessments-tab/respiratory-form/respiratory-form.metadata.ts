import { FormOption } from 'src/app/shared/models/form-option.model';

export const qualityOptions = [
  new FormOption('Dyspnea', 'dyspnea'),
  new FormOption('Tachypnea', 'tachypnea'),
  new FormOption('Bradypnea', 'bradypnea'),
  new FormOption('Apnea', 'apnea'),
  new FormOption('WNL'),
];

export const lungSoundOptions = [
  new FormOption('Coarse rhonchi'),
  new FormOption('Crackles/rales'),
  new FormOption('Wheezes expiratory'),
  new FormOption('Wheezes inspiratory'),
  new FormOption('Other'),
  new FormOption('WNL'),
];

export const coughDescriptionOptions = [
  new FormOption('Productive'),
  new FormOption('Nonproductive'),
  new FormOption('Dry'),
];

export const productiveDescriptionOptions = [
  new FormOption('Scant', 'scant'),
  new FormOption('Moderate', 'moderate'),
  new FormOption('Large', 'large'),
  new FormOption('Purulent', 'purulent'),
  new FormOption('Blood tinged', 'bloodTinged'),
  new FormOption('Black', 'black'),
  new FormOption('Green', 'green'),
  new FormOption('Yellow', 'yellow'),
  new FormOption('Thick', 'thick'),
  new FormOption('Thin', 'thin'),
  new FormOption('Tenacious', 'tenacious'),
];
