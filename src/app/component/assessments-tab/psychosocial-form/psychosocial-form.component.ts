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
    ];
  }

  ngOnInit(): void { }

  moodIndex = 0;

  moodOptions = [
    new FormOption("nonInteractive", "Non-interactive"),
    new FormOption("elated", "Elated"),
    new FormOption("tearful", "Tearful"),
    new FormOption("anxious", "Anxious"),
    new FormOption("agitated", "Agitated"),
    new FormOption("withdrawn", "Withdrawn"),
    new FormOption("flat", "Flat"),
  ]

  get moodDefault() {
    return this.controlList[this.moodIndex].default;
  }

  get moodFormGroup(): FormGroup {
    return this.formGroup.controls.mood as FormGroup;
  }

  get suicidalFormControl(): FormControl {
    return this.formGroup.controls.suicidal as FormControl;
  }

}
