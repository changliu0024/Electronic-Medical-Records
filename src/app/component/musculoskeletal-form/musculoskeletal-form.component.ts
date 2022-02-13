import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { AssessmentForm } from 'src/app/shared/assessment-form.component';
import { FormOption } from 'src/app/interface/form-option.model';

@Component({
  selector: 'app-musculoskeletal-form',
  templateUrl: './musculoskeletal-form.component.html',
  styleUrls: ['./musculoskeletal-form.component.scss']
})
export class MusculoskeletalFormComponent extends AssessmentForm implements OnInit {

  // Options
  mobilityTransferOptions = [
    new FormOption("None", "No assists"),
    new FormOption("Standby", "Standby assist"),
    new FormOption("One", "One assist"),
    new FormOption("Two", "Two assists"),
    new FormOption("Max", "Max assists"),
  ]

  deviceOptions = [
    new FormOption("gaitBelt", "Gait Belt"),
    new FormOption("walker", "Walker"),
    new FormOption("cane", "Cane"),
    new FormOption("trapeze", "Trapeze"),
  ]

  constructor() { 
    super();
    this.controlList = [
      {control: "fallScale", default: 0,  wnl: false},
      {control: "mobility", default: "None" , wnl: false},
    ];
  }

  ngOnInit(): void { }

  get fallScaleDefault() {
    return this.controlList[0].default;
  }

  get mobilityDefault() {
    return this.controlList[1].default;
  }

  get fallScaleFormControl(): FormControl {
    return this.formGroup.controls.fallScale as FormControl;
  }

  get mobilityFormControl(): FormControl {
    return this.formGroup.controls.mobility as FormControl;
  }

}
