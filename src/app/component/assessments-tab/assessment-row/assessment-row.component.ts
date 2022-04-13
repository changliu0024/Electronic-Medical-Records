import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'assessment-row',
  templateUrl: './assessment-row.component.html',
  styleUrls: ['./assessment-row.component.scss']
})
export class AssessmentRowComponent implements OnInit {

  @Input() title: string = "";
  @Input() subtitle: string = "";
  @Input() description: string = "";

  constructor() { }

  ngOnInit(): void {
  }

}
