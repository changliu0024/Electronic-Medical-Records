/**
 * EMRInputComponent
 * 
 * Customizable input used throughout the app (but mostly for nursing assessments tab). 
 * Input can be rendered as a numerical input or select input. 
 * This component makes it simple to implement an input paired with a "Within Normal Limits" checkbox, 
 * which when checked, disables the input and fills it with a provided default value.
 */

import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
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

  /** General Inputs */
  @Input() assessmentInput: boolean = false;  // Boolean to control whether or not to display "WNL" checkbox
  @Input() width?: string;
  @Input() label: string = "";  // Label for user to read what input is for
  @Input() hint?: string; // Hint that appears under the input box
  @Input() suffix?: string; // text that appears at the end of the mat-input

  /** Form control inputs */
  @Input() control: FormControl = new FormControl();  // Form control to get value for
  @Input() default: any;  // Value that should be entered when "Within Normal Limits" is checked
  @Input() wnl: boolean = false;  // Boolean that is used to toggle whether input is within normal limits (WNL).

  /** Form group inputs (for checkbox controls) */
  @Input() group: FormGroup = new FormGroup({});
  @Input() wnlLabel: string = "";

  /** Inputs for "number" type */
  @Input() min?: number;
  @Input() max?: number;

  /** Inputs for "select or checkbox" type */
  @Input() options: FormOption[] = [];  // Option list for "select" or "checkbox" type

  // Event emitter that emits when the "WNL" checkbox is changed
  @Output() wnlChange = new EventEmitter<boolean>();

  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(this.isCheckbox) { this.toggleCheckboxWNL(); }
    else {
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
    if(this.type === "number" || this.type === "select" || this.type == "text") {
      if(this.wnl) {
        // use {onlySelf: true} to restrict validity checking to the current control,
        // rather than the entire form
        this.control?.setValue(this.default, {onlySelf: true});
        this.control?.disable({onlySelf: true});
        
      }
      // If not, enable control and clear it of any value
      else {
        this.control?.enable({onlySelf: true});
        this.control?.setValue('', {onlySelf: true});
      }
    }

    this.wnlChange.emit(this.wnl)
  }

  toggleCheckboxWNL() {
    if(this.type === "checkbox" || this.type === "yes-no") {
      if(this.wnl) {
        Object.keys(this.group.controls).forEach(key => {
          this.group.controls[key].setValue(this.default, {onlySelf: true});
          this.group.controls[key].disable({onlySelf: true});
        })
      }
      else {
        Object.keys(this.group.controls).forEach(key => {
          this.group.controls[key].setValue(false, {onlySelf: true});
          this.group.controls[key].enable({onlySelf: true});
        })
      }
    }

    this.wnlChange.emit(this.wnl)
  }

  get isCheckbox() {
    return this.type === "checkbox";
  }

}
