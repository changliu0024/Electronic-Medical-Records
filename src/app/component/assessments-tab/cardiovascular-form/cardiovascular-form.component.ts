import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { AssessmentForm } from 'src/app/shared/assessment-form.component';
import { FormOption } from 'src/app/type/form-option.type';

@Component({
  selector: 'app-cardiovascular-form',
  templateUrl: './cardiovascular-form.component.html',
  styleUrls: ['./cardiovascular-form.component.scss', '../assessments-tab.component.scss']
})
export class CardiovascularFormComponent extends AssessmentForm implements OnInit {

  // Options
  pulsePatternOptions = [
    new FormOption("regular", "Regular"),
    new FormOption("irregular", "Irregular"),
  ]

  heartTonesOptions = [
    new FormOption("wnl", "WNL"),
    new FormOption("murmur", "Murmur"),
    new FormOption("gallup", "Gallup"),
  ]

  rhythmOptions = [
    new FormOption("nsr", "NSR"),
    new FormOption("atrial fibrillation", "Atrial Fibrillation"),
    new FormOption("pvcs", "PVC's"),
    new FormOption("pacs", "PAC'S"),
    new FormOption("svt", "SVT"),
    new FormOption("atrial flutter", "Atrial Flutter"),
    new FormOption("other", "Other"),
  ]

  constructor() { 
    super();
    this.controlList = [
      {control: "pulsePattern", default: "regular",  wnl: false},
      {control: "heartTones", default: "wnl" , wnl: false},
      {control: "rhythm", default: "nsr", wnl: false}
    ];
  }

  ngOnInit(): void {
  }
  
  get pulsePatternDefault() {
    return this.controlList[0].default;
  }

  get heartTonesDefault() {
    return this.controlList[1].default;
  }

  get rhythmDefault() {
    return this.controlList[2].default;
  }

  get pulsePatternFormControl(): FormControl {
    return this.formGroup.get("heartTones.pulsePattern") as FormControl;
  }

  get heartTonesFormControl(): FormControl {
    return this.formGroup.get("heartTones.heartTones") as FormControl;
  }

  get rhythmFormControl(): FormControl {
    return this.formGroup.get("heartTones.rhythm") as FormControl;
  }

}
