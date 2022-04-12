import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { FormOption } from 'src/app/type/form-option.type';
import { AssessmentForm } from 'src/app/shared/assessment-form.component';

@Component({
  selector: 'app-genitourinary-form',
  templateUrl: './genitourinary-form.component.html',
  styleUrls: ['./genitourinary-form.component.scss', '../assessments-tab.component.scss']
})

export class GenitourinaryFormComponent extends AssessmentForm implements OnInit {

  constructor() { 
    super()
    this.controlList = [
      {control: "urineColor", default: "wnl", wnl: false},
      {control: "urineCharacteristics", default: false, wnl: false},
      {control: "urinaryPattern", default: "wnl", wnl: false},
    ]
  }

  ngOnInit(): void {
  }

  colorIndex = 0;
  characteristicsIndex = 1;
  patternIndex = 2;

  urineColorOptions = [
    new FormOption("wnl", "WNL"),
    new FormOption("yellow", "Yellow"),
    new FormOption("dark yellow", "Dark Yellow"),
    new FormOption("blood tinged", "Blood Tinged"),
  ]

  urineCharacteristicsOptions = [
    new FormOption("cloudy", "Cloudy"),
    new FormOption("sediment", "Sediment"),
    new FormOption("odor", "Odor"),
  ]

  urinaryPatternOptions = [
    new FormOption("wnl", "WNL"),
    new FormOption("frequency", "Frequency"),
    new FormOption("nocturia", "Nocturia"),
    new FormOption("dysuria", "Dysuria"),
    new FormOption("incontinence", "Incontinence"),
    new FormOption("retention", "Retention"),
  ]

  get urineColorDefault() {
    return this.controlList[this.colorIndex].default;
  }

  get urineCharacteristicsDefault() {
    return this.controlList[this.characteristicsIndex].default;
  }

  get urinaryPatternDefault() {
    return this.controlList[this.patternIndex].default;
  }

  get urineColorFormControl(): FormControl {
    return this.formGroup.controls.urineColor as FormControl;
  }

  get urineCharacteristicsFormGroup(): FormGroup {
    return this.formGroup.controls.urineCharacteristics as FormGroup;
  }

  get urinaryPatternFormControl(): FormControl {
    return this.formGroup.controls.urinaryPattern as FormControl;
  }

  /**
   * Foley
   */

  get foleyJustificationFormControl(): FormControl {
    return this.formGroup.get('foley.justification') as FormControl;
  }

  get foleySecurementFormControl(): FormControl {
    return this.formGroup.get('foley.securement') as FormControl;
  }
}
