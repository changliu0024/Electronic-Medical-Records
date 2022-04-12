import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { FormOption } from 'src/app/type/form-option.type';

@Component({
  selector: 'emr-checkbox',
  templateUrl: './emr-checkbox.component.html',
  styleUrls: ['./emr-checkbox.component.scss']
})
export class EmrCheckboxComponent implements OnInit {

  // Type of input control to render
  // Available options: "number", "select", "checkbox"
  @Input() type: string = "";

  /** General Inputs */
  @Input() hasWNL: boolean = false;  // Boolean to control whether or not to display "WNL" checkbox
  @Input() label: string = "";  // Label for user to read what input is for

  /** Form control inputs */
  @Input() control: FormControl = new FormControl();  // Form control to get value for
  @Input() default: any;  // Value that should be entered when "Within Normal Limits" is checked
  @Input() wnl: boolean = false;  // Boolean that is used to toggle whether input is within normal limits (WNL).

  /** Form group inputs (for multiple checkboxes) */
  @Input() group: FormGroup = new FormGroup({});
  @Input() wnlLabel: string = ""; // label for the default option

  /** The options that will be displayed */
  @Input() options: FormOption[] = [];

  // Event emitter that emits when the "WNL" checkbox is changed
  @Output() wnlChange = new EventEmitter<boolean>();

  constructor() { }

  ngOnInit(): void {
    if(this.default == "true") {
      this.wnl = true;
    }
    else {
      this.wnl = false
    }
  }

  ngOnChanges(): void {
    this.toggleWNL();
  }

  /**
   * toggleWNL
   * 
   * Toggles the wnl property. Enables/disables input and autofills/clears
   * default value depending on value of WNL checkbox.
   */
  toggleWNL() {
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

    this.wnlChange.emit(this.wnl)
  }

  /**
   * Returns whether or not the checkbox is singular (only one checkbox)
   */
  get singular(): boolean {
    return !(this.options && this.options.length > 0)
  }
}
