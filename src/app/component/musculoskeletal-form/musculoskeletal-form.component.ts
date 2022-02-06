import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { AssessmentForm } from 'src/app/shared/assessment-form.component';
import { Musculoskeletal } from 'src/app/interface/assessment.model';
import { FormOption } from 'src/app/interface/form-option.model';

class AssistiveDevices {
  gaitBelt: boolean;
  walker: boolean;
  cane: boolean;
  trapeze: boolean;

  constructor() {
    this.gaitBelt = false;
    this.walker = false;
    this.cane = false;
    this.trapeze = false;
  }
}

@Component({
  selector: 'app-musculoskeletal-form',
  templateUrl: './musculoskeletal-form.component.html',
  styleUrls: ['./musculoskeletal-form.component.scss']
})
export class MusculoskeletalFormComponent extends AssessmentForm<Musculoskeletal> implements OnInit {

  // fallScale is outside of the form, and thus doesn't need to be a form control. This is due to
  //  an update that deprecated use of ngModel with formControlName:
  //  https://stackoverflow.com/questions/49918503/angular-6-warning-for-using-formcontrolname-and-ngmodel
  // Essentially, we cannot use the <form> tags in conjunction with template-driven forms.
  formGroup = this.fb.group({
    mobilityTransfers: ['']
  });

  assistiveDevicesFG = this.fb.group({
    gaitBelt: false,
    walker: false,
    cane: false,
    trapeze: false
  });

  mobilityTransfers = ["Standby", "One", "Two", "Max"]
  devices = [
    new FormOption("gaitBelt", "Gait Belt"),
    new FormOption("walker", "Walker"),
    new FormOption("cane", "Cane"),
    new FormOption("trapeze", "Trapeze"),
  ]

  constructor(private fb: FormBuilder) { super() }

  ngOnInit(): void { }

  /**
   * updateCheckboxData
   * 
   * Converts urine characteristics form group object to array of characteristics.
   */
  updateCheckboxData() {
    let fgObject: AssistiveDevices = new AssistiveDevices();
    let devices: string[] = [];

    Object.assign(fgObject, this.assistiveDevicesFG.value);

    // Get only the devices that are checked
    Object.keys(fgObject).forEach((key: string) => {
      if(fgObject[key as keyof AssistiveDevices] == true) {
        devices.push(key);
      }
    })

    this.data.assistiveDevices = devices;
  }
}
