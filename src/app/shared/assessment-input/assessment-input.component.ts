/**
 * AssessmentInputComponent
 * 
 * Customizable input used for the nursing assessments tab. Input can be rendered
 * as a numerical input or select input. This component makes it simple to implement
 * an input paired with a "Within Normal Limits" checkbox, which when checked,
 * disables the input and fills it with a provided default value.
 */

import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormControl } from '@angular/forms';
import { FormOption } from 'src/app/interface/form-option.model';

@Component({
  selector: 'emr-input',
  templateUrl: './assessment-input.component.html',
  styleUrls: ['./assessment-input.component.scss']
})
export class AssessmentInputComponent implements OnInit {

  // Type of input control to render
  // Available options: "number", "select", "checkbox"
  @Input() type: string = "";

  // Boolean to control whether or not to display "WNL" checkbox
  @Input() assessmentInput: boolean = false;

  // Label for user to read what input is for
  @Input() label: string = "";

  @Input() hint?: string;

  // Form control to get value for
  @Input() control!: FormControl;

  // Value that should be entered when "Within Normal Limits" is checked
  @Input() default: any;

  // // The parent FormGroup that is passed; this is needed in order to get the
  // //  specific FormControl using inputName
  // @Input() formGroup!: FormGroup;

  /* Inputs for "number" type */
  @Input() min: number = 0;
  @Input() max: number = 100;

  /* Inputs for "select" or "checkbox" type */
  @Input() options: FormOption[] = [];

  // Boolean that is used to toggle whether input is within normal limits (WNL).
  @Input() wnl: boolean = false;

  @Output() wnlChange = new EventEmitter<boolean>();

  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(this.assessmentInput) {
      console.log(changes)
      this.toggleWNL();
    }
  }


  /**
   * toggleWNL
   * 
   * Toggles the wnl property.
   */
  toggleWNL() {
    switch(this.type) {
      case "number": {
        // If within normal limits, disable control and pre-fill value
        if(this.wnl) {
          this.control.disable();
          this.control.setValue(this.default);
          
        }
        // If not, enable control and clear it of any value
        else {
          this.control.setValue('');
          this.control.enable();
        }
        break;
      }
      case "select": {
        // If within normal limits, disable control and pre-fill value
        if(this.wnl) {
          this.control.disable();
          this.control.setValue(this.default);
          
        }
        // If not, enable control and clear it of any value
        else {
          this.control.setValue('');
          this.control.enable();
        }
        break;
      }
      case "checkbox": {
        // If within normal limits, disable checkboxes; no values are checked
        if(this.wnl) {
          this.control.disable();          
        }
        // If not, enable checkboxes
        else {
          this.control.enable();
        }
        break;
      }
      default:
        break;
    }


    this.wnlChange.emit(this.wnl)
  }

}
