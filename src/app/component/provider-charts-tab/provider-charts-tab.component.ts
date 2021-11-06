import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Update } from 'src/app/services/update';
import { Timestamp } from '@firebase/firestore';

import { ProviderOrder } from '../../interface/provider-order';

@Component({
  selector: 'app-provider-charts-tab',
  templateUrl: './provider-charts-tab.component.html',
  styleUrls: ['./provider-charts-tab.component.scss']
})
export class ProviderChartsTabComponent implements OnInit {

  @Input() providerOrders: ProviderOrder[] = [];

  @Output() updatePatientEvent = new EventEmitter<Update>();

  columns: string[] = [
    "daytime",
    "orders",
    "signature",
    "verified",
    "actions"
  ];

  constructor() { }

  ngOnInit(): void {
  }

  addOrder(order: ProviderOrder) {
    this.providerOrders.push(order);
    this.updateProviderOrders()
  }

  updateProviderOrders(): void {
    // Merge providerOrders array with empty array - this triggers the
    //  ngOnChanges() in the emr-table component, since pushing to an
    //  array is not seen as a change by onChanges()
    this.providerOrders = ([] as any[]).concat(this.providerOrders);
    this.updatePatient();
  }

  // Emit the update to the parent component (the home component),
  //  indicating that we update the "providerOrders" field of current patient
  updatePatient(): void {
    // Create new update object
    let update = new Update("providerOrders", this.providerOrders);

    // Reformat update to JSON
    update = JSON.parse(JSON.stringify(update))

    // Reformat datestring to Timestamp
    update.data.forEach((order: any) => {
      order.date = Timestamp.fromMillis(order.date.seconds * 1000)
    });

    this.updatePatientEvent.emit(update);
  }
}
