import { Component, Input, OnInit } from '@angular/core';
import { Integumentary } from 'src/app/type/assessment.type';

@Component({
  selector: 'app-integumentary-info',
  templateUrl: './integumentary-info.component.html',
  styleUrls: ['./integumentary-info.component.scss']
})
export class IntegumentaryInfoComponent implements OnInit {

  @Input() data!: Integumentary;

  constructor() { }

  ngOnInit(): void {
  }

  // get location() {
  //   return this.data.wounds.location;
  // }

}
