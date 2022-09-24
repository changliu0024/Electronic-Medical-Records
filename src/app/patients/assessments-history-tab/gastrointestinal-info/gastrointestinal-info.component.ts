import { Component, OnInit } from '@angular/core';
import { Gastrointestinal } from 'src/app/shared/models/assessment.model';
import { AssessmentInfoComponent } from '../assessment-info/assessment-info.component';

@Component({
  selector: 'app-gastrointestinal-info',
  templateUrl: './gastrointestinal-info.component.html',
  styleUrls: ['./gastrointestinal-info.component.scss'],
})
export class GastrointestinalInfoComponent
  extends AssessmentInfoComponent<Gastrointestinal>
  implements OnInit
{
  constructor() {
    super();
  }

  ngOnInit(): void {}
}
