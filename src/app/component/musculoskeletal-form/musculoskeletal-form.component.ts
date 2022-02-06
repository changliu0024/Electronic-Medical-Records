import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { AssessmentForm } from 'src/app/shared/assessment-form.component';
import { FormOption } from 'src/app/interface/form-option.model';

@Component({
  selector: 'app-musculoskeletal-form',
  templateUrl: './musculoskeletal-form.component.html',
  styleUrls: ['./musculoskeletal-form.component.scss']
})
export class MusculoskeletalFormComponent extends AssessmentForm implements OnInit {

  allWNL: boolean = false;

  wnlList: {input: string, wnl: boolean}[] = [
    {input: "mobility", wnl: false},
    {input: "assistiveDevices", wnl: false},
  ];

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

  constructor() { super() }

  ngOnInit(): void { }

  updateAllWNL() {
    this.allWNL = this.wnlList != null && this.wnlList.every(t => t.wnl);
  }

  someWNL(): boolean {
    return this.wnlList.filter(t => t.wnl).length > 0 && !this.allWNL;
  }

  setAllWNL(checked: boolean) {
    this.allWNL = checked;
    this.wnlList.forEach(t => {t.wnl = checked})
  }

  get fallScaleFormControl(): FormControl {
    return this.formGroup.controls.fallScale as FormControl;
  }

  get mobilityFormControl(): FormControl {
    return this.formGroup.controls.mobility as FormControl;
  }
}
