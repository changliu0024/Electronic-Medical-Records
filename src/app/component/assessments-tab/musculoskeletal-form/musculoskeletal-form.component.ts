import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { AssessmentForm } from 'src/app/shared/assessment-form.component';
import { FormOption } from 'src/app/type/form-option.type';

@Component({
  selector: 'app-musculoskeletal-form',
  templateUrl: './musculoskeletal-form.component.html',
  styleUrls: ['./musculoskeletal-form.component.scss', '../assessments-tab.component.scss']
})
export class MusculoskeletalFormComponent extends AssessmentForm implements OnInit {

  constructor() { 
    super();
    this.controlList = [
      {control: "fallRisk", default: "None",  wnl: false},
      {control: "mobility", default: "none" , wnl: false},
      {control: "assistiveDevices", default: false, wnl: false}
    ];
  }

  ngOnInit(): void { }

  /**
   * Other
   */

  mobilityIndex = 1;
  assistiveDevicesIndex = 2;

  mobilityOptions = [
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

  get mobilityDefault() {
    return this.controlList[this.mobilityIndex].default;
  }

  get assistiveDevicesDefault() {
    return this.controlList[this.assistiveDevicesIndex].default;
  }

  get mobilityFormControl(): FormControl {
    return this.formGroup.controls.mobility as FormControl;
  }

  get assistiveDevicesFormGroup(): FormGroup {
    return this.formGroup.controls.assistiveDevices as FormGroup;
  }


  /**
   * Fall Risk
   */

   ageOptions = [
    new FormOption("60 - 69 years", "60 - 69 years (1 point)"),
    new FormOption("70 - 79 years", "70 - 79 years (2 points)"),
    new FormOption("greater than or equal to 80 years", "greater than or equal to 80 years (3 points)"),
  ]

  fallHistoryOption = "One fall within 6 months before admission (5 points)";

  ebuOptions = [
    new FormOption("incontinence", "Incontinence (2 points)"),
    new FormOption("urgency or frequency", "Urgency or frequency (2 points)"),
    new FormOption("urgency/frequency and incontinence", "Urgency/frequency and incontinence (4 points)"),
  ]

  medicationsOptions = [
    new FormOption("on 1 high fall risk drug", "On 1 high fall risk drug (3 points)"),
    new FormOption("on 2 or more high fall risk drugs", "On 2 or more high fall risk drugs (5 points)"),
    new FormOption("sedated procedure within past 24 hours", "Sedated procedure within past 24 hours (7 points)"),
  ]

  pceOptions = [
    new FormOption("one present", "One present (1 point)"),
    new FormOption("two present", "Two present (2 points)"),
    new FormOption("three or more present", "3 or more present (3 points)"),
  ]

  fallRiskMobilityOptions = [
    new FormOption("assistance", "Requires assistance or supervision for mobility, transfer, or ambulation (2 points)"),
    new FormOption("gait", "Unsteady gait (2 points)"),
    new FormOption("impairment", "Visual or auditory impairment affecting mobility (2 points)"),
  ]

  cognitionOptions = [
    new FormOption("awareness", "Altered awareness of immediate physical environment (1 point)"),
    new FormOption("impulsive", "Impulsive (2 points)"),
    new FormOption("understanding", "Lack of understanding of one's physical and cognitive limitations (4 points)"),
  ]

  get fallRiskDefault() {
    return this.controlList[0].default;
  }

  get ageFormControl(): FormControl {
    return this.formGroup.get("fallRisk.age") as FormControl;
  }

  get fallHistoryFormControl(): FormControl {
    return this.formGroup.get("fallRisk.fallHistory") as FormControl;
  }

  get ebuFormControl(): FormControl {
    return this.formGroup.get("fallRisk.ebu") as FormControl;
  }

  get medicationsFormControl(): FormControl {
    return this.formGroup.get("fallRisk.medications") as FormControl;
  }

  get pceFormControl(): FormControl {
    return this.formGroup.get("fallRisk.pce") as FormControl;
  }

  get fallRiskMobilityFormGroup(): FormGroup {
    return this.formGroup.get("fallRisk.mobility") as FormGroup;
  }

  get cognitionFormGroup(): FormGroup {
    return this.formGroup.get("fallRisk.cognition") as FormGroup;
  }

  get ageScore() {
    switch(this.ageFormControl.value) {
      case "60 - 69 years": return 1;
      case "70 - 79 years": return 2;
      case "greater than or equal to 80 years": return 3;
      default: return 0;
    }
  }

  get FallHistoryScore() {
    return this.fallHistoryFormControl.value ? 5 : 0;
  }

  get ebuScore() {
    switch(this.ebuFormControl.value) {
      case "incontinence": return 2;
      case "urgency or frequency": return 2;
      case "urgency/frequency and incontinence": return 4;
      default: return 0;
    }
  }

  get medicationsScore() {
    switch(this.medicationsFormControl.value) {
      case "on 1 high fall risk drug": return 3;
      case "on 2 or more high fall risk drugs": return 5;
      case "sedated procedure within past 24 hours": return 7;
      default: return 0;
    }
  }

  get pceScore() {
    switch(this.pceFormControl.value) {
      case "one present": return 1;
      case "two present": return 2;
      case "three or more present": return 3;
      default: return 0;
    }
  }

  get fallRiskMobilityScore() {
    let score = 0;
    let controls = this.fallRiskMobilityFormGroup.controls;

    if(controls.assistance.value) { score += 2 };
    if(controls.gait.value) { score += 2 };
    if(controls.impairment.value) { score += 2 };

    return score;
  }

  get cognitionScore() {
    let score = 0;
    let controls = this.cognitionFormGroup.controls;

    if(controls.awareness.value) { score += 1 };
    if(controls.impulsive.value) { score += 2 };
    if(controls.understanding.value) { score += 4 };

    return score;
  }

  get fallRiskScore() {
    return this.ageScore + this.FallHistoryScore + this.ebuScore + this.medicationsScore
      + this.pceScore + this.fallRiskMobilityScore + this.cognitionScore;
  }

  get fallRiskCategory(): string {
    if(this.fallRiskScore < 6) { return "Low"}
    else if(this.fallRiskScore >= 6 && this.fallRiskScore <= 13) { return "Medium"}
    else { return "High"}
  }
}
