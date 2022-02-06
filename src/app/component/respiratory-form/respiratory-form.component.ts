import { Component, OnInit } from '@angular/core';
import { AssessmentForm } from 'src/app/shared/assessment-form.component';
import { Respiratory } from 'src/app/interface/assessment.model';
import { FormOption } from 'src/app/interface/form-option.model';

@Component({
  selector: 'app-respiratory-form',
  templateUrl: './respiratory-form.component.html',
  styleUrls: ['./respiratory-form.component.scss']
})
export class RespiratoryFormComponent extends AssessmentForm<Respiratory> implements OnInit {

  rhythms = [
    new FormOption("regular", "Regular"),
    new FormOption("irregular", "Irregular"),
  ]

  qualities = [
    new FormOption("dyspnea", "Dyspnea"),
    new FormOption("tachypnea", "Tachypnea"),
    new FormOption("bradypnea", "Bradypnea"),
    new FormOption("apnea", "Apnea"),
  ]

  constructor() { super() }

  ngOnInit(): void {
  }

}
