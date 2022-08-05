import { Component, Input, OnInit } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';

/**
 * A wrapper for the mat-checkbox component. Displays a checkbox with a label
 * next to it, along with header text above the checkbox (if any).
 * 
 * To see examples where this component is used, visit the any of the classes that extend the
 * AssessmentForm class (e.g. Cardiovascular, Gastrointestinal, Genitourinary).
 */
@Component({
  selector: 'emr-checkbox',
  templateUrl: './emr-checkbox.component.html',
  styleUrls: ['./emr-checkbox.component.scss']
})
export class EmrCheckboxComponent implements OnInit {

  // General inputs

  /**
   * The header displayed above the checkbox.
   */
  @Input() title: string = "";

  /**
   * The text to display next to the checkbox.
   */
  @Input() label: string = "" // Text to put next to checkbox

  // Form control inputs

  /**
   * The FormControl to get/set the value for.
   */
  @Input() control: UntypedFormControl = new UntypedFormControl();

  constructor() { }

  ngOnInit(): void {}
}
