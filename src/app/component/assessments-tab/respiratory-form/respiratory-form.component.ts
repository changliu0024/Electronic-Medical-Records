import { Component, OnInit } from '@angular/core';
import { AssessmentForm } from 'src/app/shared/assessment-form.component';
import { FormOption } from 'src/app/type/form-option.type';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-respiratory-form',
  templateUrl: './respiratory-form.component.html',
  styleUrls: ['./respiratory-form.component.scss', '../assessments-tab.component.scss']
})
export class RespiratoryFormComponent extends AssessmentForm implements OnInit {

  constructor() { 
    super() 
    this.controlList = [
      {control: "quality", default: "wnl", wnl: false},
      {control: "rul", default: "wnl", wnl: false},
      {control: "rll", default: "wnl", wnl: false},
      {control: "rml", default: "wnl", wnl: false},
      {control: "lul", default: "wnl", wnl: false},
      {control: "lll", default: "wnl", wnl: false},
    ]
  }

  ngOnInit(): void {
    // Create listener on cough form control to reset cough descriptor form control value
    this.coughFormControl.valueChanges.subscribe(() => {
      // Only reset the other controls if the current value is false
      if(this.coughFormControl.value == false) {
        this.coughDescriptorFormControl.setValue('');
        Object.keys(this.productiveDescriptorFormGroup.controls).forEach(key => {
          this.productiveDescriptorFormGroup.controls[key].setValue(false);
        });
      }
    })
  }

  /**
   * Respiratory Pattern
   */

  qualityIndex = 0;

  qualityOptions = [
    new FormOption("dyspnea", "Dyspnea"),
    new FormOption("tachypnea", "Tachypnea"),
    new FormOption("bradypnea", "Bradypnea"),
    new FormOption("apnea", "Apnea"),
    new FormOption("wnl", "WNL"),
  ]

  get qualityDefault() {
    return this.controlList[this.qualityIndex].default;
  }

  get rhythmFormControl(): FormControl {
    return this.formGroup.get("respiratoryPattern.regularRhythm") as FormControl;
  }

  get qualityFormControl(): FormControl {
    return this.formGroup.get("respiratoryPattern.quality") as FormControl;
  }

  /**
   * Lung Sounds
   */

  rulIndex = 1;
  rllIndex = 2;
  rmlIndex = 3;
  lulIndex = 4;
  lllIndex = 5;

  lungSoundOptions = [
    new FormOption("coarse rhonchi", "Coarse rhonchi"),
    new FormOption("crackles/rales", "Crackles/rales"),
    new FormOption("wheezes expiratory", "Wheezes expiratory"),
    new FormOption("wheezes inspiratory", "Wheezes inspiratory"),
    new FormOption("other", "Other"),
    new FormOption("wnl", "WNL"),
  ]

  get lungSoundDefault() {
    return this.controlList[1].default;
  }

  get rulFormControl(): FormControl {
    return this.formGroup.get("lungSounds.rul") as FormControl;
  }

  get rllFormControl(): FormControl {
    return this.formGroup.get("lungSounds.rll") as FormControl;
  }

  get rmlFormControl(): FormControl {
    return this.formGroup.get("lungSounds.rml") as FormControl;
  }

  get lulFormControl(): FormControl {
    return this.formGroup.get("lungSounds.lul") as FormControl;
  }

  get lllFormControl(): FormControl {
    return this.formGroup.get("lungSounds.lll") as FormControl;
  }

  /**
   * Cough
   */

  coughDescriptorOptions = [
    new FormOption("productive", "Productive"),
    new FormOption("nonproductive", "Nonproductive"),
    new FormOption("dry", "Dry"),
  ]

  productiveDescriptorOptions = [
    new FormOption("scant", "Scant"),
    new FormOption("moderate", "Moderate"),
    new FormOption("large", "Large"),
    new FormOption("purulent", "Purulent"),
    new FormOption("bloodTinged", "Blood tinged"),
    new FormOption("black", "Black"),
    new FormOption("green", "Green"),
    new FormOption("yellow", "Yellow"),
    new FormOption("thick", "Thick"),
    new FormOption("thin", "Thin"),
    new FormOption("tenacious", "Tenacious"),
  ]

  get coughFormControl(): FormControl {
    return this.formGroup.controls.cough as FormControl;
  }

  get coughDescriptorFormControl(): FormControl {
    return this.formGroup.controls.coughDescriptor as FormControl;
  }

  get productiveDescriptorFormGroup(): FormGroup {
    return this.formGroup.controls.productiveDescriptor as FormGroup;
  }

  get isCoughPresent(): boolean {
    return this.coughFormControl.value;
  }

  get isCoughProductive(): boolean {
    return (this.coughDescriptorFormControl.value as string).toLocaleLowerCase() == "productive";
  }
}
