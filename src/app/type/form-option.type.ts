/**
 * FormOption class
 * 
 * Used to define options for form inputs (e.g. select inputs).
 */

export class FormOption {
  value: string;      // the key that is used by Angular to add option to option list
  viewValue: string;  // the value that is displayed on the client end

  constructor(value: string, viewValue: string) {
    this.value = value;
    this.viewValue = viewValue;
  }
}