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

  /**
   * The name of the FormControl that the option refers to, if any.
   * This MUST be provided if the option is used in the emr-checkbox-group.
   */
  controlName?: string;

  constructor(label: string, controlName?: string, value?: string) {
    this.label = label;
    this.value = value ? value : label; // key defaults to label if no key is provided
    this.controlName = controlName;
  }
}
