import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AssessmentForm } from 'src/app/shared/assessment-form.component';
import { FormOption } from 'src/app/type/form-option.type';

@Component({
  selector: 'app-psychosocial-form',
  templateUrl: './psychosocial-form.component.html',
  styleUrls: ['./psychosocial-form.component.scss', '../assessments-tab.component.scss']
})
export class PsychosocialFormComponent extends AssessmentForm implements OnInit {

  constructor() { 
    super();
    this.controlList = [
      {control: "mood", default: false,  wnl: false},
      {control: "suicidal", default: "no", wnl: false},
    ];
  }

  ngOnInit(): void { }

  moodIndex = 0;
  suicidalIndex = 1;

  moodOptions = [
    new FormOption("nonInteractive", "Non-interactive"),
    new FormOption("elated", "Elated"),
    new FormOption("tearful", "Tearful"),
    new FormOption("anxious", "Anxious"),
    new FormOption("agitated", "Agitated"),
    new FormOption("withdrawn", "Withdrawn"),
    new FormOption("flat", "Flat"),
  ]

  suicidalOptions = [
    new FormOption("yes", "Yes"),
    new FormOption("no", "No"),
  ]

  get moodDefault() {
    return this.controlList[this.moodIndex].default;
  }

  get suicidalDefault() {
    return this.controlList[this.suicidalIndex].default;
  }

  get moodFormGroup(): FormGroup {
    return this.formGroup.controls.mood as FormGroup;
  }

  get suicidalFormControl(): FormControl {
    return this.formGroup.controls.suicidal as FormControl;
  }

}
