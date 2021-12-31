import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Genitourinary } from 'src/app/interface/assessment.model';
import { FormOption } from 'src/app/interface/form-option.model';
import { AssessmentForm } from 'src/app/base/assessment-form.component';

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

export class GenitourinaryFormComponent extends AssessmentForm<Genitourinary> implements OnInit {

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

  urineColors = [
    new FormOption("yellow", "Yellow"),
    new FormOption("dark yellow", "Dark Yellow"),
    new FormOption("blood tinged", "Blood Tinged"),
  ]

  urinaryPatterns = [
    new FormOption("frequency", "Frequency"),
    new FormOption("nocturia", "Nocturia"),
    new FormOption("dysuria", "Dysuria"),
  ]

  characteristics = [
    new FormOption("clear", "Clear"),
    new FormOption("cloudy", "Cloudy"),
    new FormOption("sediment", "Sediment"),
    new FormOption("odor", "Odor"),
  ]

  constructor(private fb: FormBuilder) { super() }

  ngOnInit(): void {
  }

  /**
   * updateCheckboxData
   * 
   * Converts urine characteristics form group object to array of characteristics.
   */
  updateCheckboxData() {
    let fgObject: UrineCharacteristics = new UrineCharacteristics();
    let characteristics: string[] = [];

    Object.assign(fgObject, this.urineCharFG.value);

    // Get only the characteristics that are checked
    Object.keys(fgObject).forEach((key: string) => {
      if(fgObject[key as keyof UrineCharacteristics] == true) {
        characteristics.push(key);
      }
    })

    this.data.urineCharacteristics = characteristics;
  }
}
