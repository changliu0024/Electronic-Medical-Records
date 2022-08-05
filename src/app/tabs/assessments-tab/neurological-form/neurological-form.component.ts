import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { AssessmentForm } from 'src/app/shared/assessment-form.component';
import { FormOption } from 'src/app/types/form-option.type';

@Component({
  selector: 'app-neurological-form',
  templateUrl: './neurological-form.component.html',
  styleUrls: ['./neurological-form.component.scss', '../assessments-tab.component.scss']
})
export class NeurologicalFormComponent extends AssessmentForm implements OnInit {

  constructor() { 
    super(); 
    this.controlList = [
      {control: "loc", default: "WNL" , wnl: false},
      {control: "handGrips", default: "WNL" , wnl: false},
      {control: "lePushPull", default: "WNL" , wnl: false},
      {control: "pupillaryResponse", default: "WNL" , wnl: false},
      {control: "leftPupillaryDilation", default: "WNL" , wnl: false},
      {control: "rightPupillaryDilation", default: "WNL" , wnl: false},
      {control: "rue", default: "Full sensation" , wnl: false},
      {control: "rle", default: "Full sensation" , wnl: false},
      {control: "lle", default: "Full sensation" , wnl: false},
      {control: "lue", default: "Full sensation" , wnl: false},
      {control: "tremors", default: "None" , wnl: false},
    ];
  }

  ngOnInit(): void {
  }

  locIndex = 0;
  handGripsIndex = 1;
  lePushPullIndex = 2;
  pupillaryResponseIndex = 3;

  locOptions = [
    new FormOption("Lethargic"),
    new FormOption("Somnolent"),
    new FormOption("WNL"),
  ]

  orientationOptions = [
    new FormOption("NOT TO person", "person"),
    new FormOption("NOT TO place", "place"),
    new FormOption("NOT TO time", "time"),
    new FormOption("NOT TO situation", "situation"),
  ]

  // Options for handGrips and lePushPull
  extremityStrengthOptions = [
    new FormOption("Moderate"),
    new FormOption("Weak"),
    new FormOption("WNL"),
  ]

  pupillaryResponseOptions = [
    new FormOption("Sluggish"),
    new FormOption("Absent"),
    new FormOption("WNL"),
  ]

  get locDefault() {
    return this.controlList[this.locIndex].default;
  }

  get handGripsDefault() {
    return this.controlList[this.handGripsIndex].default;
  }

  get lePushPullDefault() {
    return this.controlList[this.lePushPullIndex].default;
  }

  get pupillaryResponseDefault() {
    return this.controlList[this.pupillaryResponseIndex].default;
  }

  get locFormControl(): UntypedFormControl {
    return this.formGroup.controls.loc as UntypedFormControl;
  }

  get orientationFormGroup(): UntypedFormGroup {
    return this.formGroup.controls.orientation as UntypedFormGroup;
  }

  get extremityMovementFormControl(): UntypedFormControl {
    return this.formGroup.controls.extremityMovement as UntypedFormControl;
  }

  get handGripsFormControl(): UntypedFormControl {
    return this.formGroup.controls.handGrips as UntypedFormControl;
  }

  get lePushPullFormControl(): UntypedFormControl {
    return this.formGroup.controls.lePushPull as UntypedFormControl;
  }

  get pupillaryResponseFormControl(): UntypedFormControl {
    return this.formGroup.controls.pupillaryResponse as UntypedFormControl;
  }

  /**
   * Pupillary Dilation
   */

  leftPupillaryDilationIndex = 4;
  rightPupillaryDilationIndex = 5;

  pupillaryDilationOptions = [
    new FormOption("2mm"),
    new FormOption("4mm"),
    new FormOption("6mm"),
    new FormOption("8mm"),
  ]

  get pupillaryDilationDefault() {
    return this.controlList[this.leftPupillaryDilationIndex].default;
  }

  get leftPupillaryDilationFormControl(): UntypedFormControl {
    return this.formGroup.get("pupillaryDilation.left") as UntypedFormControl;
  }

  get rightPupillaryDilationFormControl(): UntypedFormControl {
    return this.formGroup.get("pupillaryDilation.right") as UntypedFormControl;
  }


  /**
   * Glasgow Coma Scale Score
   */

   get gcssFormControl(): UntypedFormControl {
    return this.formGroup.controls.gcss as UntypedFormControl;
  }


  /**
   * Sensation
   */

  rueIndex = 6;
  rleIndex = 7;
  lleIndex = 8;
  lueIndex = 9;

  sensationOptions = [
    new FormOption("Numbness"),
    new FormOption("Tingling"),
    new FormOption("Full sensation")
  ]

  get sensationDefault() {
    return this.controlList[this.rueIndex].default;
  }

  get rueFormControl(): UntypedFormControl {
    return this.formGroup.get("sensation.rue") as UntypedFormControl;
  }

  get rleFormControl(): UntypedFormControl {
    return this.formGroup.get("sensation.rle") as UntypedFormControl;
  }

  get lueFormControl(): UntypedFormControl {
    return this.formGroup.get("sensation.lue") as UntypedFormControl;
  }

  get lleFormControl(): UntypedFormControl {
    return this.formGroup.get("sensation.lle") as UntypedFormControl;
  }


  /**
   * Tremors
   */

  tremorsIndex = 10;

  tremorsOptions = [
    new FormOption("RUE", "rue"),
    new FormOption("RLE", "rle"),
    new FormOption("LLE", "lle"),
    new FormOption("LUE", "lue"),
  ]

  get tremorsFormGroup(): UntypedFormGroup {
    return this.formGroup.controls.tremors as UntypedFormGroup;
  }
 
}
