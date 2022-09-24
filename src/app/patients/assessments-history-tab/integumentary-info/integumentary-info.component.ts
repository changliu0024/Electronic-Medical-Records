import { Component, Input, OnInit } from '@angular/core';
import { Integumentary } from 'src/app/shared/models/assessment.model';
import { AssessmentInfoComponent } from '../assessment-info/assessment-info.component';

@Component({
  selector: 'app-integumentary-info',
  templateUrl: './integumentary-info.component.html',
  styleUrls: ['./integumentary-info.component.scss'],
})
export class IntegumentaryInfoComponent
  extends AssessmentInfoComponent<Integumentary>
  implements OnInit
{
  constructor() {
    super();
  }

  ngOnInit(): void {}
}
