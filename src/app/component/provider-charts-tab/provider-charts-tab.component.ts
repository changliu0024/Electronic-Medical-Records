import { Component, OnInit } from '@angular/core';

import { ProviderOrder } from '../../interface/provider-order';

@Component({
  selector: 'app-provider-charts-tab',
  templateUrl: './provider-charts-tab.component.html',
  styleUrls: ['./provider-charts-tab.component.scss']
})
export class ProviderChartsTabComponent implements OnInit {

  columns: string[] = [
    "daytime",
    "orders",
    "signature",
    "verified",
    "actions"
  ];

  po1 = new ProviderOrder(
    1,
    Date(),
    [
      "Discharge today",
      "Patient to attend Alcoholic Anonymous (AA)",
      "Disulifiram 500 mg per day for 14 days",
      "Schedule follow-up appointment in 10 days"
    ],
    "R Peterson, MD",
    true,
    ["Edit", "Delete"]
  );

  po2 = new ProviderOrder(
    2,
    Date(),
    [
      "91-DIVOC Vaccine"
    ],
    "R Peterson, MD",
    true,
    ["Edit", "Delete"]
  );

  providerOrders = [this.po1, this.po2]

  constructor() { }

  ngOnInit(): void {
  }

  addOrder(order: ProviderOrder) {
    this.providerOrders.push(order);

    // Merge providerOrders array with empty array - this triggers the
    //  ngOnChanges() in the emr-table component, since pushing to an
    //  array is not seen as a change by onChanges()
    this.providerOrders = ([] as any[]).concat(this.providerOrders);
  }
}
