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

  constructor() { 
    super();
    this.controlList = [
      {control: "pulsePattern", default: "regular",  wnl: false},
      {control: "heartTones", default: "wnl" , wnl: false},
      {control: "rhythm", default: "nsr", wnl: false},
      {control: "jvd", default: false, wnl: true},
      {control: "gnpe", default: false, wnl: true},
      {control: "rightHand", default: "wnl", wnl: false},
      {control: "rightFoot", default: "wnl", wnl: false},
      {control: "leftFoot", default: "wnl", wnl: false},
      {control: "leftHand", default: "wnl", wnl: false},
      {control: "generalizedPerfusion", default: "wnl", wnl: false},
      {control: "leftHand", default: "wnl", wnl: false},
      {control: "capRefill", default: "wnl", wnl: true},
      {control: "rue", default: "wnl", wnl: false},
      {control: "rle", default: "wnl", wnl: false},
      {control: "lue", default: "wnl", wnl: false},
      {control: "lle", default: "wnl", wnl: false},
    ];
  }

  ngOnInit(): void {
  }

  /**
   * Heart Tones
   */
   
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
  
  /**
   * Edema
   */

  pittingEdemaOptions = [
    new FormOption("wnl", "WNL"),
    new FormOption("1", "1 +"),
    new FormOption("2", "2 +"),
    new FormOption("3", "3 +"),
    new FormOption("4", "4 +"),
  ]

  get jvdFormControl(): FormControl {
    return this.formGroup.get("edema.jvd") as FormControl;
  }

  get gnpeFormControl(): FormControl {
    return this.formGroup.get("edema.gnpe") as FormControl;
  }

  get rightHandFormControl(): FormControl {
    return this.formGroup.get("edema.pittingEdema.rightHand") as FormControl;
  }

  get rightFootFormControl(): FormControl {
    return this.formGroup.get("edema.pittingEdema.rightFoot") as FormControl;
  }

  get leftFootFormControl(): FormControl {
    return this.formGroup.get("edema.pittingEdema.leftFoot") as FormControl;
  }

  get leftHandFormControl(): FormControl {
    return this.formGroup.get("edema.pittingEdema.leftHand") as FormControl;
  }

  /**
   * Other
   */

  generalizedPerfusionOptions = [
    new FormOption("wnl", "WNL"),
    new FormOption("cold", "Cold"),
    new FormOption("pale", "Pale"),
    new FormOption("cyanotic", "Cyanotic"),
    new FormOption("palpitations", "Palpitations"),
  ]

  pulseOptions = [
    new FormOption("wnl", "WNL"),
    new FormOption("strong", "+3 strong"),
    new FormOption("weak", "+1 weak, thready"),
    new FormOption("absent", "0 absent"),
  ]

  get generalizedPerfusionFormControl(): FormControl {
    return this.formGroup.get("generalizedPerfusion") as FormControl;
  }

  get capRefillFormControl(): FormControl {
    return this.formGroup.get("capRefill") as FormControl;
  }

  get rueFormControl(): FormControl {
    return this.formGroup.get("pulses.rue") as FormControl;
  }

  get rleFormControl(): FormControl {
    return this.formGroup.get("pulses.rle") as FormControl;
  }

  get lueFormControl(): FormControl {
    return this.formGroup.get("pulses.lue") as FormControl;
  }

  get lleFormControl(): FormControl {
    return this.formGroup.get("pulses.lle") as FormControl;
  }

}
