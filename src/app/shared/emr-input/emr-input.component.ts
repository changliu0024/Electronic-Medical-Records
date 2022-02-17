/**
 * EMRInputComponent
 * 
 * Customizable input used throughout the app (but mostly for nursing assessments tab). 
 * Input can be rendered as a numerical input or select input. 
 * This component makes it simple to implement an input paired with a "Within Normal Limits" checkbox, 
 * which when checked, disables the input and fills it with a provided default value.
 */

import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormControl } from '@angular/forms';
import { FormOption } from 'src/app/type/form-option.type';

@Component({
  selector: 'emr-input',
  templateUrl: './emr-input.component.html',
  styleUrls: ['./emr-input.component.scss']
})
export class EmrInputComponent implements OnInit {

  // Type of input control to render
  // Available options: "number", "select", "checkbox"
  @Input() type: string = "";

  // Boolean to control whether or not to display "WNL" checkbox
  @Input() assessmentInput: boolean = false;

  // Label for user to read what input is for
  @Input() label: string = "";

  // Hint that appears under the input box
  @Input() hint?: string;

  // Form control to get value for
  @Input() control!: FormControl;

  // Value that should be entered when "Within Normal Limits" is checked
  @Input() default: any;

  // Inputs for "number" type
  @Input() min: number = 0;
  @Input() max: number = 100;

  // Option list for "select" or "checkbox" type
  @Input() options: FormOption[] = [];

  // Boolean that is used to toggle whether input is within normal limits (WNL).
  @Input() wnl: boolean = false;

  // Event emitter that emits when the "WNL" checkbox is changed
  @Output() wnlChange = new EventEmitter<boolean>();

  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.toggleWNL();
  }


  /**
   * toggleWNL
   * 
   * Toggles the wnl property. Enables/disables input and autofills/clears
   * default value depending on value of WNL checkbox.
   */
  toggleWNL() {
    if(this.type === "number" || this.type === "select") {
      if(this.wnl) {
        // use {onlySelf: true} to restrict validity checking to the current control,
        // rather than the entire form
        this.control.setValue(this.default, {onlySelf: true});
        this.control.disable({onlySelf: true});
        
      }
      // If not, enable control and clear it of any value
      else {
        this.control.enable({onlySelf: true});
        this.control.setValue('', {onlySelf: true});
      }
    }

    this.wnlChange.emit(this.wnl)
  }

}
