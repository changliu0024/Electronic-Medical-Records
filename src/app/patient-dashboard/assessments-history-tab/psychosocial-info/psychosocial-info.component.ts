import { Component, OnInit } from '@angular/core';
import { Psychosocial } from 'src/app/types/assessment.type';
import { AssessmentInfoComponent } from '../assessment-info/assessment-info.component';

@Component({
  selector: 'app-psychosocial-info',
  templateUrl: './psychosocial-info.component.html',
  styleUrls: ['./psychosocial-info.component.scss']
})
export class PsychosocialInfoComponent extends AssessmentInfoComponent<Psychosocial> implements OnInit {

  constructor() { super(); }

  ngOnInit(): void {
  }

  get isSuicidal() {
    return this.data.suicidal ? "Yes" : "No";
  }

}
