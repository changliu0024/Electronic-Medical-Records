import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { getMatIconFailedToSanitizeLiteralError } from '@angular/material/icon';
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
export class MusculoskeletalFormComponent implements OnInit {

  @Input() data: Musculoskeletal = new Musculoskeletal();
  @Output() dataChange = new EventEmitter<Musculoskeletal>();

  formGroup = this.fb.group({
    fallScale: [''],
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

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    console.log(this.assistiveDevicesFG.value)
  }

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

  updateMusculoskeletalAssessment() {
    this.dataChange.emit(this.data);
  }

}
