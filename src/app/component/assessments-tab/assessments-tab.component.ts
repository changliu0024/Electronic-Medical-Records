/**
 * assessments-tab.component.ts
 * 
 * The nursing assessments tab contains several child components, each
 * which handle the form for each assessment category. The assessment
 * tab and the child components communicate via two-way data binding:
 * the assessment tab contains the Assessment object, which is passed to
 * and altered by the child (form handler) components. This enables the
 * inputs to the forms to immediately update the main Assessment object.
 */


import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Assessment } from 'src/app/interface/assessment.model';

@Component({
  selector: 'app-assessments-tab',
  templateUrl: './assessments-tab.component.html',
  styleUrls: ['./assessments-tab.component.scss']
})
export class AssessmentsTabComponent implements OnInit {

  assessment: Assessment = new Assessment();

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
  }

  addAssessment(): void {
    console.log(this.assessment);
  }

}
