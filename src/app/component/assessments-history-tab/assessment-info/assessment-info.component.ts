import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-assessment-info',
  templateUrl: './assessment-info.component.html',
  styleUrls: ['./assessment-info.component.scss']
})
export class AssessmentInfoComponent<T> implements OnInit {
  
  @Input() data!: T;

  constructor() { }

  ngOnInit(): void {
  }

}
