import { Component, OnInit } from '@angular/core';
import { Musculoskeletal } from 'src/app/type/assessment.type';
import { AssessmentInfoComponent } from '../assessment-info/assessment-info.component';

@Component({
  selector: 'app-musculoskeletal-info',
  templateUrl: './musculoskeletal-info.component.html',
  styleUrls: ['./musculoskeletal-info.component.scss']
})
export class MusculoskeletalInfoComponent extends AssessmentInfoComponent<Musculoskeletal> implements OnInit {

  constructor() { super(); }

  ngOnInit(): void {
  }

}
