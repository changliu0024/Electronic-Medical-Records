import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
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
      {control: "heartTones", default: "WNL" , wnl: false},
      {control: "rhythm", default: "NSR", wnl: false},
      {control: "generalizedPerfusion", default: "WNL", wnl: false},
    ];
  }

  ngOnInit(): void {
  }

  /**
   * Heart Tones
   */

  heartTonesIndex = 0;
  rhythmIndex = 1;

  heartTonesOptions = [
    new FormOption("Murmur"),
    new FormOption("Gallup"),
    new FormOption("WNL"),
  ]

  rhythmOptions = [
    new FormOption("Atrial Fibrillation"),
    new FormOption("PVC's"),
    new FormOption("PAC's"),
    new FormOption("SVT"),
    new FormOption("Atrial Flutter"),
    new FormOption("Other"),
    new FormOption("NSR"),
  ]

  get heartTonesDefault() {
    return this.controlList[this.heartTonesIndex].default;
  }

  get rhythmDefault() {
    return this.controlList[this.rhythmIndex].default;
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

  // For displaying edema one at a time based on user's selection
  pittingEdemaControl = new FormControl('');

  edemaControlOptions = [
    new FormOption("Right hand"),
    new FormOption("Right foot"),
    new FormOption("Left foot"),
    new FormOption("Left hand"),
  ]

  pittingEdemaOptions = [
    new FormOption("1+"),
    new FormOption("2+"),
    new FormOption("3+"),
    new FormOption("4+"),
    new FormOption("WNL"),
  ]

  // edemaControlList = [
  //   {control: this.rightHandFormControl, default: "WNL", wnl: false},
  //   {control: this.rightFootFormControl, default: "WNL", wnl: false},
  //   {control: this.leftFootFormControl, default: "WNL", wnl: false},
  //   {control: this.leftHandFormControl, default: "WNL", wnl: false},
  // ]

  get currentEdemaName(): string {
    return this.pittingEdemaControl.value;
  }

  // get pittingEdemaDefault() {
  //   return this.edemaControlList[0].default;
  // }

  get jvdFormControl(): FormControl {
    return this.formGroup.get("edema.jvd") as FormControl;
  }

  get gnpeFormControl(): FormControl {
    return this.formGroup.get("edema.gnpe") as FormControl;
  }

  // get edemaFormControlsArray() {
  //   return Object.keys(this.formGroup.get("edema.pittingEdema")?.value);
  // }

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

  generalizedPerfusionIndex = 2;

  generalizedPerfusionOptions = [
    new FormOption("Cold"),
    new FormOption("Pale"),
    new FormOption("Cyanotic"),
    new FormOption("Palpitations"),
    new FormOption("WNL"),
  ]

  extremityOptions = [
    new FormOption("RUE"),
    new FormOption("RLE"),
    new FormOption("LUE"),
    new FormOption("LLE"),
  ]

  pulseOptions = [
    new FormOption("+3 strong"),
    new FormOption("+2 normal"),
    new FormOption("+1 weak, thready"),
    new FormOption("0 absent"),
  ]

  pulseControlList = [
    {control: this.formGroup.get("pulses.rue")}
    // {control: this.rueFormControl, default: "+2 normal", wnl: false},
    // {control: this.rleFormControl, default: "+2 normal", wnl: false},
    // {control: this.lueFormControl, default: "+2 normal", wnl: false},
    // {control: this.lleFormControl, default: "+2 normal", wnl: false},
  ]

  // For displaying extremity pulses one at a time based on user's selection
  extremityControl = new FormControl('');

  get generalizedPerfusionDefault() {
    return this.controlList[this.generalizedPerfusionIndex].default;
  }

  // get pulseDefault() {
  //   return this.pulseControlList[0].default;
  // }

  get generalizedPerfusionFormControl(): FormControl {
    return this.formGroup.get("generalizedPerfusion") as FormControl;
  }

  get capRefillFormControl(): FormControl {
    return this.formGroup.get("capRefill") as FormControl;
  }

  get pulseFormControlsArray() {
    return Object.keys(this.formGroup.controls.pulses.value);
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
