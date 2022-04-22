/**
 * EMRInputComponent
 * 
 * Customizable input used throughout the app (but mostly for nursing assessments tab). 
 * Input can be rendered as a numerical input or select input. 
 * This component makes it simple to implement an input paired with a "Within Normal Limits" checkbox, 
 * which when checked, disables the input and fills it with a provided default value.
 */

import { Component, EventEmitter, Input, OnInit, Output, SimpleChange } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { FormOption } from 'src/app/type/form-option.type';

@Component({
  selector: 'emr-input',
  templateUrl: './emr-input.component.html',
  styleUrls: ['./emr-input.component.scss']
})
export class EmrInputComponent implements OnInit {

  // Type of input control to render
  // Available options: "text", "number", "select", "date"
  @Input() type: string = "";

  /** General Inputs */
  @Input() hasWNL: boolean = false;  // Boolean to control whether or not to display "WNL" checkbox
  @Input() width?: string;  // Controls the width of the mat-form-field that is displayed
  @Input() label: string = "";  // Label for user to read what input is for
  @Input() hint?: string; // Hint that appears under the input box
  @Input() suffix?: string; // text that appears at the end of the mat-input

  /** Form control inputs */
  @Input() control: FormControl = new FormControl();  // Form control to get value for
  @Input() default: any;  // Value that should be entered when "Within Normal Limits" is checked
  @Input() wnl: boolean = false;  // Boolean that is used to toggle whether input is within normal limits (WNL).

  /** Inputs for "number" type */
  @Input() min?: number;
  @Input() max?: number;

  /** Inputs for "select" type */
  @Input() options: FormOption[] = [];  // Option list for "select" type

  // Event emitter that emits when the "WNL" checkbox is changed
  @Output() wnlChange = new EventEmitter<boolean>();

  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChange): void {
    if(this.hasWNL) {
      this.toggleWNL();
    }
  }


  /**
   * toggleWNL
   * 
   * Toggles the wnl property. Enables/disables input and autofills/clears
   * default value depending on value of WNL checkbox.
   */
  toggleWNL() {
    if(this.wnl) {
      this.toDefaultValue();
    }
    else {
      this.clearControl();
    }
  }

  toDefaultValue() {
    // use {onlySelf: true} to restrict validity checking to the current control,
    // rather than the entire form
    this.control?.setValue(this.default, {onlySelf: true});
    this.control?.disable({onlySelf: true});
    this.wnlChange.emit(this.wnl);
  }

  clearControl() {
    // Enable control and clear it of any value
    this.control?.enable({onlySelf: true});
    this.control?.setValue('', {onlySelf: true});
    this.wnlChange.emit(this.wnl);
  }

  selectionChanged(event: any) {
    if(event.value == this.default) {
      this.wnl = !this.wnl;
      this.toDefaultValue();
    }
  }
}
