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

  // Boolean to store value of "All Within Normal Limits" checkbox
  allWNL: boolean = false;

  // List to store value of "Within Normal Limits" checkboxes within each assessment input component
  wnlList: {input: string, wnl: boolean}[] = [];

  constructor() { }

  ngOnInit(): void {
  }

    /**
   * updateAllWNL
   * 
   * Sets allWNL to true if all wnl properties in the wnlList are true; otherwise,
   * allWNL is set to false.
   */
     updateAllWNL() {
      this.allWNL = this.wnlList != null && this.wnlList.every(t => t.wnl);
    }
  
    /**
     * someWNL
     * 
     * @returns boolean indicating whether or not the wnlList is all true)
     */
    someWNL(): boolean {
      return this.wnlList.filter(t => t.wnl).length > 0 && !this.allWNL;
    }
  
    /**
     * setAllWNL
     * 
     * @param checked boolean that represents whether the "All WNL" box is checked or not
     * 
     * Sets all "wnl" properties in the wnlList to the value of the "All WNL" box
     */
    setAllWNL(checked: boolean) {
      this.allWNL = checked;
      this.wnlList.forEach(t => {t.wnl = checked})
    }

}
