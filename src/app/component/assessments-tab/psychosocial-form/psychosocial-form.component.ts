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

  moodOptions = [
    new FormOption("nonInteractive", "Non-interactive"),
    new FormOption("elated", "Elated"),
    new FormOption("tearful", "Tearful"),
    new FormOption("withdrawn", "Withdrawn"),
    new FormOption("flat", "Flat"),
  ]

  suicidalOptions = [
    new FormOption("no", "No"),
    new FormOption("yes", "Yes")
  ]

  constructor() { 
    super();
    this.controlList = [
      {control: "mood", default: false,  wnl: false},
      {control: "suicidal", default: "no", wnl: false},
    ];
  }

  ngOnInit(): void { }

  get moodDefault() {
    return this.controlList[0].default;
  }

  get suicidalDefault() {
    return this.controlList[1].default;
  }

  get moodFormGroup(): FormGroup {
    return this.formGroup.controls.mood as FormGroup;
  }

  get suicidalFormControl(): FormControl {
    return this.formGroup.controls.suicidal as FormControl;
  }

}
