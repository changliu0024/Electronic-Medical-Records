import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FormOption } from 'src/app/type/form-option.type';

@Component({
  selector: 'emr-checkbox-group',
  templateUrl: './emr-checkbox-group.component.html',
  styleUrls: ['./emr-checkbox-group.component.scss']
})
export class EmrCheckboxGroupComponent implements OnInit {

  /** General Inputs */
  @Input() hasWNL: boolean = false;  // Boolean to control whether or not to display "WNL" checkbox
  @Input() label: string = "";  // Label for user to read what input is for

  /** Form control inputs */
  @Input() default: any;  // Value that should be entered when "Within Normal Limits" is checked
  @Input() wnl: boolean = false;  // Boolean that is used to toggle whether input is within normal limits (WNL).

  /** Form group inputs (to handle multiple checkboxes) */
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

}
