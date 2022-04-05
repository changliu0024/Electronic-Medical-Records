import { Component, OnInit } from '@angular/core';
import { AssessmentForm } from 'src/app/shared/assessment-form.component';
import { FormOption } from 'src/app/type/form-option.type';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-gastrointestinal-form',
  templateUrl: './gastrointestinal-form.component.html',
  styleUrls: ['./gastrointestinal-form.component.scss', '../assessments-tab.component.scss']
})
export class GastrointestinalFormComponent extends AssessmentForm implements OnInit {

  // Options for DatePicker
  minDate: Date;
  maxDate: Date;

  bowelSoundsOptions = [
    new FormOption("hypoactive", "Hypoactive"),
    new FormOption("hyperactive", "Hyperactive"),
    new FormOption("absent", "Absent"),
  ]

  emesisOptions = [
    new FormOption("small", "Small"),
    new FormOption("medium", "Medium"),
    new FormOption("large", "Large"),
  ]

  stomaSiteOptions = [
    new FormOption("pink", "Pink"),
    new FormOption("beefy red", "Beefy red"),
    new FormOption("pale", "Pale"),
    new FormOption("purple", "Purple"),
  ]

  constructor() { 
    super();

    this.controlList = [
      // {control: "bowelSoundsRuq", default: "absent", wnl: true},
      // {control: "bowelSoundsRlq", default: "absent", wnl: true},
      // {control: "bowelSoundsLuq", default: "absent", wnl: true},
      {control: "bowelSoundsLlq", default: "absent", wnl: true},
      {control: "emesis",default: "medium", wnl: false},
      {control: "stomaSite", default: "pink", wnl: false},
    ];

    const currentYear = new Date().getFullYear();
    this.minDate = new Date(currentYear - 20, 0, 1);
    this.maxDate = new Date();
  }

  ngOnInit(): void {
  }

  // get bowelSoundsDefault() {
  //   return this.controlList[0].default;
  // }

  get emesisDefault() {
    return this.controlList[1].default;
  }

  get stomaSiteDefault() {
    return this.controlList[2].default;
  }

  // get bowelSoundsFormControl(): FormControl {
  //   return this.formGroup.controls.bowelSounds as FormControl;
  // }

  get dateLastBMFormControl(): FormControl {
    return this.formGroup.controls.dateLastBM as FormControl;
  }

  get emesisFormControl(): FormControl {
    return this.formGroup.controls.emesis as FormControl;
  }

  get stomaSiteFormControl(): FormControl {
    return this.formGroup.get('ostomy.stomaSite') as FormControl;
  }
}
