/**
 * Holds information about options for form inputs (e.g. select inputs).
 */
export class FormOption {
  /**
   * The value that is displayed on the client end.
   */
  viewValue: string;
    
  /**
   * The key that is used by Angular to add the option to the list of valid options.
   * Defaults to the passed viewValue if no key is provided in the constructor.
   */
  key: string;

  /**
   * The name of the FormControl that the option refers to, if any.
   * This MUST be provided if the option is used in the emr-checkbox-group.
   */
  controlName?: string;

  constructor(viewValue: string, controlName?: string, key?: string) {
    this.key = key ? key : viewValue;  // key defaults to viewValue if no key is provided
    this.viewValue = viewValue;
    this.controlName = controlName;
  }
}