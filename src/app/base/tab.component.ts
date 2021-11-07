import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Update } from '../services/update';

@Component({
  selector: 'app-base',
  template: `
    <p>
      tab works!
    </p>
  `,
  styles: [
  ]
})
export class TabComponent implements OnInit {

  @Output() updatePatientEvent = new EventEmitter<Update>();

  constructor() { }

  ngOnInit(): void {
  }

}
