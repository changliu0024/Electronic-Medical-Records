import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { AssessmentForm } from 'src/app/shared/assessment-form.component';
import { FormOption } from 'src/app/interface/form-option.model';
import { AssessmentInputComponent } from 'src/app/shared/assessment-input/assessment-input.component';

@Component({
  selector: 'app-musculoskeletal-form',
  templateUrl: './musculoskeletal-form.component.html',
  styleUrls: ['./musculoskeletal-form.component.scss']
})
export class MusculoskeletalFormComponent extends AssessmentForm implements OnInit {

  // Options
  mobilityTransfers = [
    new FormOption("None", "No assists"),
    new FormOption("Standby", "Standby assist"),
    new FormOption("One", "One assist"),
    new FormOption("Two", "Two assists"),
    new FormOption("Max", "Max assists"),
  ]

  devices = [
    new FormOption("gaitBelt", "Gait Belt"),
    new FormOption("walker", "Walker"),
    new FormOption("cane", "Cane"),
    new FormOption("trapeze", "Trapeze"),
  ]

  constructor() { 
    super();
    this.wnlList = [
      {input: "mobility", wnl: false},
      {input: "assistiveDevices", wnl: false},
    ];
  }

  ngOnInit(): void { }

  get fallScaleFormControl(): FormControl {
    return this.formGroup.controls.fallScale as FormControl;
  }

  get mobilityFormControl(): FormControl {
    return this.formGroup.controls.mobility as FormControl;
  }
}
