import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'assessment-row',
  templateUrl: './assessment-row.component.html',
  styleUrls: ['./assessment-row.component.scss'],
})
export class AssessmentRowComponent implements OnInit {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() description = '';

  constructor() {}

  ngOnInit(): void {}
}
