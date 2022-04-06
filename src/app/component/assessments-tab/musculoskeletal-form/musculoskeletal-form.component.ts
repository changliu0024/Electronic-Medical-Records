import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { AssessmentForm } from 'src/app/shared/assessment-form.component';
import { FormOption } from 'src/app/type/form-option.type';

@Component({
  selector: 'app-musculoskeletal-form',
  templateUrl: './musculoskeletal-form.component.html',
  styleUrls: ['./musculoskeletal-form.component.scss', '../assessments-tab.component.scss']
})
export class MusculoskeletalFormComponent extends AssessmentForm implements OnInit {

  // Options
  mobilityTransferOptions = [
    new FormOption("none", "No assists"),
    new FormOption("standby", "Standby assist"),
    new FormOption("one", "One assist"),
    new FormOption("two", "Two assists"),
    new FormOption("max", "Max assists"),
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
      {control: "mobility", default: "none" , wnl: false},
      {control: "assistiveDevices", default: false, wnl: false}
    ];
  }

  ngOnInit(): void { }

  get fallScaleDefault() {
    return this.controlList[0].default;
  }

  get mobilityDefault() {
    return this.controlList[1].default;
  }

  get assistiveDevicesDefault() {
    return this.controlList[2].default;
  }

  get fallScaleFormControl(): FormControl {
    return this.formGroup.controls.fallScale as FormControl;
  }

  get mobilityFormControl(): FormControl {
    return this.formGroup.controls.mobility as FormControl;
  }

  get assistiveDevicesFormGroup(): FormGroup {
    return this.formGroup.controls.assistiveDevices as FormGroup;
  }

}
