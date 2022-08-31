import { Component, OnInit } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { AssessmentForm } from 'src/app/shared/assessment-form.component';
import { FormOption } from 'src/app/types/form-option.type';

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
      {control: "rightHand", default: "WNL", wnl: false},
      {control: "rightFoot", default: "WNL", wnl: false},
      {control: "leftFoot", default: "WNL", wnl: false},
      {control: "leftHand", default: "WNL", wnl: false},
      {control: "generalizedPerfusion", default: "WNL", wnl: false},
      {control: "rue", default: "+2 normal", wnl: false},
      {control: "rle", default: "+2 normal", wnl: false},
      {control: "lue", default: "+2 normal", wnl: false},
      {control: "lle", default: "+2 normal", wnl: false},
    ];
  }

  ngOnInit(): void {
    // Clear the "Other Rhythm" control if the user switches from "Other" to a different option
    this.rhythmFormControl.valueChanges.subscribe((value: string) => {
      if(value != "Other") {
        this.otherRhythmFormControl.setValue('');
      }
    })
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

  get pulsePatternFormControl(): UntypedFormControl {
    return this.formGroup.get("heartTones.pulsePattern") as UntypedFormControl;
  }

  get heartTonesFormControl(): UntypedFormControl {
    return this.formGroup.get("heartTones.heartTones") as UntypedFormControl;
  }

  get rhythmFormControl(): UntypedFormControl {
    return this.formGroup.get("heartTones.rhythm") as UntypedFormControl;
  }

  get otherRhythmFormControl(): UntypedFormControl {
    return this.formGroup.get("heartTones.otherRhythm") as UntypedFormControl;
  }

  get isOtherRhythm() {
    return this.rhythmFormControl.value == "Other";
  }
  
  /**
   * Edema
   */

  rightHandIndex = 2;
  rightFootIndex = 3;
  leftFootIndex = 4;
  leftHandIndex = 5;

  pittingEdemaOptions = [
    new FormOption("1+"),
    new FormOption("2+"),
    new FormOption("3+"),
    new FormOption("4+"),
    new FormOption("WNL"),
  ]

  get pittingEdemaDefault() {
    return this.controlList[this.rightHandIndex].default;
  }

  get jvdFormControl(): UntypedFormControl {
    return this.formGroup.get("edema.jvd") as UntypedFormControl;
  }

  get gnpeFormControl(): UntypedFormControl {
    return this.formGroup.get("edema.gnpe") as UntypedFormControl;
  }

  get rightHandFormControl(): UntypedFormControl {
    return this.formGroup.get("edema.pittingEdema.rightHand") as UntypedFormControl;
  }

  get rightFootFormControl(): UntypedFormControl {
    return this.formGroup.get("edema.pittingEdema.rightFoot") as UntypedFormControl;
  }

  get leftFootFormControl(): UntypedFormControl {
    return this.formGroup.get("edema.pittingEdema.leftFoot") as UntypedFormControl;
  }

  get leftHandFormControl(): UntypedFormControl {
    return this.formGroup.get("edema.pittingEdema.leftHand") as UntypedFormControl;
  }

  /**
   * Other
   */

  generalizedPerfusionIndex = 6;
  rueIndex = 7;
  rleIndex = 8;
  lueIndex = 9;
  lleIndex = 10;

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

  get generalizedPerfusionDefault() {
    return this.controlList[this.generalizedPerfusionIndex].default
  }

  get pulseDefault() {
    return this.controlList[this.rueIndex].default;
  }

  get generalizedPerfusionFormControl(): UntypedFormControl {
    return this.formGroup.get("generalizedPerfusion") as UntypedFormControl;
  }

  get capRefillFormControl(): UntypedFormControl {
    return this.formGroup.get("capRefill") as UntypedFormControl;
  }

  get rueFormControl(): UntypedFormControl {
    return this.formGroup.get("pulses.rue") as UntypedFormControl;
  }

  get rleFormControl(): UntypedFormControl {
    return this.formGroup.get("pulses.rle") as UntypedFormControl;
  }

  get lueFormControl(): UntypedFormControl {
    return this.formGroup.get("pulses.lue") as UntypedFormControl;
  }

  get lleFormControl(): UntypedFormControl {
    return this.formGroup.get("pulses.lle") as UntypedFormControl;
  }

}
