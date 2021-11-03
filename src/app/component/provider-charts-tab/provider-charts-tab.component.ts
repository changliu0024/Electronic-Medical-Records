import { Component, Input, OnInit } from '@angular/core';

import { ProviderOrder } from '../../interface/provider-order';

@Component({
  selector: 'app-provider-charts-tab',
  templateUrl: './provider-charts-tab.component.html',
  styleUrls: ['./provider-charts-tab.component.scss']
})
export class ProviderChartsTabComponent implements OnInit {

  @Input() providerOrders: ProviderOrder[] = [];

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
    console.log(this.providerOrders)

    // Merge providerOrders array with empty array - this triggers the
    //  ngOnChanges() in the emr-table component, since pushing to an
    //  array is not seen as a change by onChanges()
    this.providerOrders = ([] as any[]).concat(this.providerOrders);
  }
}
