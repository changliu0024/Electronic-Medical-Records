/**
 * assessment-form.component.ts
 * 
 * The purpose of this class is to provide base input, output, and methods for nursing
 * assessment forms.
 *
 */

import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
  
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
export class AssessmentForm implements OnInit {

  // Assume formGroup will be non-null; it must be passed to any extensions of AssessmentForm
  @Input() formGroup!: FormGroup;

  constructor() { }

  ngOnInit(): void {
  }

}
