import { Component, OnInit } from '@angular/core';
import { Genitourinary } from 'src/app/shared/models/assessment.model';
import { AssessmentInfoComponent } from '../assessment-info/assessment-info.component';

@Component({
  selector: 'app-genitourinary-info',
  templateUrl: './genitourinary-info.component.html',
  styleUrls: ['./genitourinary-info.component.scss'],
})
export class GenitourinaryInfoComponent
  extends AssessmentInfoComponent<Genitourinary>
  implements OnInit
{
  constructor() {
    super();
  }

  ngOnInit(): void {}
}
