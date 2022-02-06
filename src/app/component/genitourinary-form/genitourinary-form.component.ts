import { Component, OnInit } from '@angular/core';
import { FormOption } from 'src/app/interface/form-option.model';
import { AssessmentForm } from 'src/app/shared/assessment-form.component';

@Component({
  selector: 'app-genitourinary-form',
  templateUrl: './genitourinary-form.component.html',
  styleUrls: ['./genitourinary-form.component.scss']
})

export class GenitourinaryFormComponent extends AssessmentForm implements OnInit {

  urineColors = [
    new FormOption("yellow", "Yellow"),
    new FormOption("dark yellow", "Dark Yellow"),
    new FormOption("blood tinged", "Blood Tinged"),
  ]

  characteristics = [
    new FormOption("clear", "Clear"),
    new FormOption("cloudy", "Cloudy"),
    new FormOption("sediment", "Sediment"),
    new FormOption("odor", "Odor"),
  ]

  urinaryPatterns = [
    new FormOption("frequency", "Frequency"),
    new FormOption("nocturia", "Nocturia"),
    new FormOption("dysuria", "Dysuria"),
  ]

  constructor() { super() }

  ngOnInit(): void {
  }
}
