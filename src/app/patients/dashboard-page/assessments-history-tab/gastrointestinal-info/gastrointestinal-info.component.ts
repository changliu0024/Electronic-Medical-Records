import { Component, OnInit } from '@angular/core';
import { Timestamp } from 'firebase/firestore';
import { HOUR24_DATE_CONFIG } from 'src/app/global';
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

  getDateString(tmstp: Timestamp | null) {
    return tmstp?.toDate().toLocaleString([], HOUR24_DATE_CONFIG).replace(',', ' @');
  }
}
