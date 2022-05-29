import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { FormOption } from 'src/app/types/form-option.type';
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
      {control: "urineColor", default: "WNL", wnl: false},
      {control: "urineCharacteristics", default: false, wnl: false},
      {control: "urinaryPattern", default: false, wnl: false},
    ]
  }

  ngOnInit(): void {
  }

  colorIndex = 0;
  characteristicsIndex = 1;
  patternIndex = 2;

  urineColorOptions = [
    new FormOption("Yellow"),
    new FormOption("Dark Yellow"),
    new FormOption("Blood Tinged"),
    new FormOption("WNL"),
  ]

  urineCharacteristicsOptions = [
    new FormOption("Cloudy", "cloudy"),
    new FormOption("Sediment", "sediment"),
    new FormOption("Odor", "odor"),
  ]

  urinaryPatternOptions = [
    new FormOption("Frequency", "frequency"),
    new FormOption("Nocturia", "nocturia"),
    new FormOption("Dysuria", "dysuria"),
    new FormOption("Incontinence", "incontinence"),
    new FormOption("Retention", "retention"),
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

  get urinaryPatternFormGroup(): FormGroup {
    return this.formGroup.controls.urinaryPattern as FormGroup;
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
