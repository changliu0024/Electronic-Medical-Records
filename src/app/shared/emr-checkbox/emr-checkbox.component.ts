import { Component, Input, OnInit } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';

/**
 * A wrapper for the p-checkbox component. Displays a checkbox with a label
 * next to it.
 *
 * To see examples where this component is used, visit any of the classes that extend the
 * AssessmentFormComponent class (e.g. Cardiovascular, Gastrointestinal, Genitourinary).
 */
@Component({
  selector: 'emr-checkbox',
  templateUrl: './emr-checkbox.component.html',
  styleUrls: ['./emr-checkbox.component.scss'],
})
export class EmrCheckboxComponent implements OnInit {
  /**
   * The text to display next to the checkbox.
   */
  @Input() label: string = '';

  /**
   * The FormControl to get/set the value for.
   */
  @Input() control: UntypedFormControl = new UntypedFormControl();

  constructor() {}

  ngOnInit(): void {}
}
