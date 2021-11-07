import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Timestamp } from 'firebase/firestore';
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

  // Emit the update to the parent component (the home component),
  //  indicating that we update the [field] field of current patient
  updatePatient(field: string, data: any[]): void {
    // Create new update object
    let update = new Update(field, data);

    // Reformat update to JSON
    update = JSON.parse(JSON.stringify(update))

    // Reformat datestrings in data to Timestamp
    update.data.forEach((order: any) => {
      order.date = Timestamp.fromMillis(order.date.seconds * 1000)
    });

    this.updatePatientEvent.emit(update);
  }

}
