import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AssessmentForm } from 'src/app/shared/assessment-form.component';
import { FormOption } from 'src/app/type/form-option.type';

@Component({
  selector: 'app-integumentary-form',
  templateUrl: './integumentary-form.component.html',
  styleUrls: ['./integumentary-form.component.scss', '../assessments-tab.component.scss']
})
export class IntegumentaryFormComponent extends AssessmentForm implements OnInit {

  constructor() {
    super();
    this.controlList = [
      {control: "skinAppearance", default: false,  wnl: false},
    ];
  }

  ngOnInit(): void {
  }

  skinAppearanceOptions = [
    new FormOption("diaphoresis", "Diaphoresis"),
    new FormOption("pallor", "Pallor"),
    new FormOption("poorTurgor", "Poor Turgor"),
    new FormOption("cool", "Cool"),
    new FormOption("modeling", "Modeling"),
    new FormOption("jaundice", "Jaundice"),
  ];

  stagingOptions = [
    new FormOption("stageOne", "Stage One"),
    new FormOption("stageTwo", "Stage Two"),
    new FormOption("stageThree", "Stage Three"),
    new FormOption("stageFour", "Stage Four"),
    new FormOption("unstageable", "Unstageable"),
  ];

  careOptions = [
    new FormOption("abd", "ABD"),
    new FormOption("gauze", "Gauze"),
    new FormOption("dressingChange", "Wet to dry dressing change"),
    new FormOption("pharmAgent", "Pharmaceutical agent (See MAR)"),
    new FormOption("steriStrips", "Steri strips"),
    new FormOption("staples", "Staples"),
    new FormOption("wellApproximated", "Well approximated"),
    new FormOption("dehiscence", "Dehiscence"),
  ];

  get skinAppearanceDefault() {
    return this.controlList[0].default;
  }

  get skinAppearanceFormGroup(): FormGroup {
    return this.formGroup.controls.skinAppearance as FormGroup;
  }

  get locationFormControl(): FormControl {
    return this.formGroup.get('wounds.location') as FormControl;
  }

  get stagingFormControl(): FormControl {
    return this.formGroup.get('wounds.staging') as FormControl;
  }

  get careFormGroup(): FormGroup {
    return this.formGroup.get('wounds.care') as FormGroup;
  }

}
