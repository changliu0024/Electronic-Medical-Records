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

  constructor() { 
    super();

    this.controlList = [
      {control: "ruq", default: "wnl", wnl: false},
      {control: "rlq", default: "wnl", wnl: false},
      {control: "luq", default: "wnl", wnl: false},
      {control: "llq", default: "wnl", wnl: false},
      {control: "nausea", default: "no", wnl: false},
      {control: "emesis",default: "wnl", wnl: false},
      {control: "bowelControl", default: "continence", wnl: false},
      {control: "stomaSite", default: "none", wnl: false},
      {control: "output", default: "formed", wnl: false},
      {control: "hemorrhoids", default: "absent", wnl: false},
    ];

    const currentYear = new Date().getFullYear();
    this.minDate = new Date(currentYear - 20, 0, 1);
    this.maxDate = new Date();
  }

  ngOnInit(): void {
  }

  /**
   * Bowel Sounds
   */

  ruqIndex = 0;
  rlqIndex = 1;
  luqIndex = 2;
  llqIndex = 3;

  bowelSoundsOptions = [
    new FormOption("hypoactive", "Hypoactive"),
    new FormOption("hyperactive", "Hyperactive"),
    new FormOption("absent", "Absent"),
    new FormOption("wnl", "WNL"),
  ]

  get bowelSoundsDefault() {
    return this.controlList[0].default;
  }

  get ruqFormControl(): FormControl {
    return this.formGroup.get('bowelSounds.ruq') as FormControl;
  }

  get rlqFormControl(): FormControl {
    return this.formGroup.get('bowelSounds.rlq') as FormControl;
  }

  get luqFormControl(): FormControl {
    return this.formGroup.get('bowelSounds.luq') as FormControl;
  }

  get llqFormControl(): FormControl {
    return this.formGroup.get('bowelSounds.llq') as FormControl;
  }


  /**
   * Other
   */

  nauseaIndex = 4;
  emesisIndex = 5;
  bowelControlIndex = 6;
  hemorrhoidsIndex = 9;

  nauseaOptions = [
    new FormOption("no", "No"),
    new FormOption("yes", "Yes"),
  ]

  emesisOptions = [
    new FormOption("small", "Small"),
    new FormOption("medium", "Medium"),
    new FormOption("large", "Large"),
    new FormOption("wnl", "WNL"),
  ]

  bowelControlOptions = [
    new FormOption("incontinence", "Incontinence"),
    new FormOption("continence", "Continence"),
  ]

  hemorrhoidsOptions = [
    new FormOption("present", "Present"),
    new FormOption("absent", "Absent"),
  ]

  get nauseaDefault() {
    return this.controlList[this.nauseaIndex].default;
  }

  get emesisDefault() {
    return this.controlList[this.emesisIndex].default;
  }

  get bowelControlDefault() {
    return this.controlList[this.bowelControlIndex].default;
  }

  get hemorrhoidsDefault() {
    return this.controlList[this.hemorrhoidsIndex].default;
  }

  get dateLastBMFormControl(): FormControl {
    return this.formGroup.controls.dateLastBM as FormControl;
  }

  get nauseaFormControl(): FormControl {
    return this.formGroup.controls.nausea as FormControl;
  }

  get emesisFormControl(): FormControl {
    return this.formGroup.controls.emesis as FormControl;
  }

  get bowelControlFormControl(): FormControl {
    return this.formGroup.controls.bowelControl as FormControl;
  }

  get hemorrhoidsFormControl(): FormControl {
    return this.formGroup.controls.hemorrhoids as FormControl;
  }


  /**
   * Ostomy
   */

  stomaSiteIndex = 7;
  outputIndex = 8;

  stomaSiteOptions = [
    new FormOption("pink", "Pink"),
    new FormOption("beefy red", "Beefy red"),
    new FormOption("pale", "Pale"),
    new FormOption("purple", "Purple"),
    new FormOption("none", "None"),
  ]

  outputOptions = [
    new FormOption("loose", "Loose"),
    new FormOption("watery", "Watery"),
    new FormOption("formed", "Formed"),
  ]

  get stomaSiteDefault() {
    return this.controlList[this.stomaSiteIndex].default;
  }
  
  get outputDefault() {
    return this.controlList[this.outputIndex].default;
  }

  get stomaSiteFormControl(): FormControl {
    return this.formGroup.get('ostomy.stomaSite') as FormControl;
  }

  get outputFormControl(): FormControl {
    return this.formGroup.get('ostomy.output') as FormControl;
  }
}
