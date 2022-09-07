import { FEMALE, MALE } from 'src/app/global';
import { FormOption } from 'src/app/shared/models/form-option.model';

export const minMeasurement: number = 0;

/**
 * The maximum age that can be input in the age FormControl.
 */
export const maxAge: number = 130;

/**
 * The maximum number of kilograms that can be input in the weight FormControl.
 */
export const maxWeight: number = 300;

/**
 * The maximum number of feet that can be input in the heightFeet FormControl.
 */
export const maxFeet: number = 10;

/**
 * The maximum number of inches that can be input in the heightInches FormControl.
 */
export const maxInches: number = 11;

/**
 * The options for the "Code Status" input.
 */
export const codeStatusOptions: FormOption[] = [
  new FormOption('Full'),
  new FormOption('Limited'),
  new FormOption('DNR'),
  new FormOption('Comfort Care'),
];

/**
 * The options for the "Sex" input.
 */
export const sexOptions: FormOption[] = [new FormOption(FEMALE), new FormOption(MALE)];
