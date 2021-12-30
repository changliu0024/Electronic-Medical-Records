import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-genitourinary-form',
  templateUrl: './genitourinary-form.component.html',
  styleUrls: ['./genitourinary-form.component.scss']
})

export class GenitourinaryFormComponent implements OnInit {

  selectedUrineColor: string = "";
  selectedUrineCharacteristic: string = "";
  selectedUrinaryPattern: string = "";

  formGroup = this.fb.group({
    urineColor: [''],
    urineCharacteristics: [''],
    urinaryPattern: ['']
  })

  urineColors = ["Yellow", "Dark Yellow", "Blood-Tinged"]
  urineCharacteristics = ["Clear", "Cloudy", "Sediment", "Odor"]
  urinaryPatterns = ["Frequency", "Nocturia", "Dysuria"]

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
  }

  updatePatient() {
    console.log(this.selectedUrineColor)
    console.log(this.selectedUrineCharacteristic)
    console.log(this.selectedUrinaryPattern)
  }
}
