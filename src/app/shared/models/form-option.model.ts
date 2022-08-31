import { UntypedFormControl } from '@angular/forms';

/**
 * Holds information about options for form inputs (e.g. select inputs).
 */
export class FormOption {
  /**
   * The label that is displayed on the client end.
   */
  label: string;

  /**
   * The value of the option.
   * Defaults to the passed label if no key is provided in the constructor.
   */
  value: string;

  constructor(label: string, value?: string) {
    this.label = label;
    this.value = value ? value : label; // key defaults to label if no key is provided
  }
}

export class CheckboxOption {
  label: string;
  value?: string;
  control: UntypedFormControl;

  constructor(label: string, control: UntypedFormControl, value?: string) {
    this.label = label;
    this.value = value ? value : label;
    this.control = control;
  }
}
