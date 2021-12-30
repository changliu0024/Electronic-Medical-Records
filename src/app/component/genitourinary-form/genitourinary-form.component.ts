import { Component, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Assessment } from 'src/app/interface/assessment.model';
import { EventEmitter } from '@angular/core';

class UrineCharacteristics {
  clear: boolean;
  cloudy: boolean;
  sediment: boolean;
  odor: boolean;

  constructor() {
    this.clear = false;
    this.cloudy = false;
    this.sediment = false;
    this.odor = false;
  }
}

@Component({
  selector: 'app-genitourinary-form',
  templateUrl: './genitourinary-form.component.html',
  styleUrls: ['./genitourinary-form.component.scss']
})

export class GenitourinaryFormComponent implements OnInit {

  @Input() assessment: Assessment = new Assessment();
  @Output() assessmentChange = new EventEmitter<Assessment>();

  formGroup = this.fb.group({
    urineColor: [''],
    urinaryPattern: ['']
  });

  urineCharFG = this.fb.group({
    clear: false,
    cloudy: false,
    sediment: false,
    odor: false
  });

  urineColors = ["Yellow", "Dark Yellow", "Blood-Tinged"]
  // urineCharacteristics = ["Clear", "Cloudy", "Sediment", "Odor"]
  urinaryPatterns = ["Frequency", "Nocturia", "Dysuria"]

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
  }

  /**
   * updateCharacteristics
   * 
   * Converts urine characteristics form group object to array of characteristics.
   */
  updateCharacteristics() {
    let fgObject: UrineCharacteristics = new UrineCharacteristics();
    let characteristics: string[] = [];

    Object.assign(fgObject, this.urineCharFG.value);

    // Get only the characteristics that are checked
    Object.keys(fgObject).forEach((key: string) => {
      if(fgObject[key as keyof UrineCharacteristics] == true) {
        characteristics.push(key);
      }
    })

    this.assessment.urineCharacteristics = characteristics;
  }

  updateGenitourinaryAssessment() {
    this.assessmentChange.emit(this.assessment);
  }

}
