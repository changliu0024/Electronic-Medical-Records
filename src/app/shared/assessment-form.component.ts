/**
 * assessment-form.component.ts
 * 
 * The purpose of this class is to provide base input, output, and methods for nursing
 * assessment forms.
 *
 */

import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
  
@Component({
  selector: 'app-base',
  template: `
    <p>
      assessment-form works!
    </p>
  `,
  styles: [
  ]
})
export class AssessmentForm<T> implements OnInit {
  // We assume data is not null - it must be an input for every assessment form
  //  that inherits this class.
  @Input() data!: T;
  @Output() dataChange = new EventEmitter<T>();

  constructor() { }

  ngOnInit(): void {
  }

  /**
   * updateCheckboxData
   * 
   * Function to be overridden to convert form group data to an array.
   */
  updateCheckboxData() {
  }

  updateAssessment() {
    this.dataChange.emit(this.data);
  }
}
