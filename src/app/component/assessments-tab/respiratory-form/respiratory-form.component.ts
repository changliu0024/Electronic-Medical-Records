import { Component, OnInit } from '@angular/core';
import { AssessmentForm } from 'src/app/shared/assessment-form.component';
import { FormOption } from 'src/app/type/form-option.type';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-respiratory-form',
  templateUrl: './respiratory-form.component.html',
  styleUrls: ['./respiratory-form.component.scss', '../assessments-tab.component.scss']
})
export class RespiratoryFormComponent extends AssessmentForm implements OnInit {

  rhythmOptions = [
    new FormOption("regular", "Regular"),
    new FormOption("irregular", "Irregular"),
  ]

  qualityOptions = [
    new FormOption("dyspnea", "Dyspnea"),
    new FormOption("tachypnea", "Tachypnea"),
    new FormOption("bradypnea", "Bradypnea"),
    new FormOption("apnea", "Apnea"),
  ]

  constructor() { 
    super() 
    this.controlList = [
      {control: "rhythm", default: "regular", wnl: false},
      {control: "quality", default: "dyspnea", wnl: false}
    ]
  }

  ngOnInit(): void {
  }

  get rhythmDefault() {
    return this.controlList[0].default;
  }

  get qualityDefault() {
    return this.controlList[1].default;
  }

  get rhythmFormControl(): FormControl {
    return this.formGroup.get("respiratoryPattern.rhythm") as FormControl;
  }

  get qualityFormControl(): FormControl {
    return this.formGroup.get("respiratoryPattern.quality") as FormControl;
  }

}
