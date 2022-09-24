import { Component, OnInit } from '@angular/core';
import { Neurological } from 'src/app/shared/models/assessment.model';
import { AssessmentInfoComponent } from '../assessment-info/assessment-info.component';

@Component({
  selector: 'app-neurological-info',
  templateUrl: './neurological-info.component.html',
  styleUrls: ['./neurological-info.component.scss'],
})
export class NeurologicalInfoComponent
  extends AssessmentInfoComponent<Neurological>
  implements OnInit
{
  constructor() {
    super();
  }

  ngOnInit(): void {}
}
