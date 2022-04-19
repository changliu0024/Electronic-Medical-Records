/**
 * FormOption class
 * 
 * Used to define options for form inputs (e.g. select inputs).
 */

export class FormOption {
  key: string;        // the key that is used by Angular to add option to option list
  viewValue: string;  // the value that is displayed on the client end
  controlName?: string // the name of the FormControl that the form option refers to, if any
                        // this must be provided if it is used in emr-checkbox-group

  constructor(viewValue: string, controlName?: string, key?: string) {
    this.key = key ? key : viewValue;  // key defaults to viewValue if no key is provided
    this.viewValue = viewValue;
    this.controlName = controlName;
  }
}