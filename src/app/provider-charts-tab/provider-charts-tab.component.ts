import { Component, OnInit } from '@angular/core';

import { ProviderOrder } from '../provider-order';

@Component({
  selector: 'app-provider-charts-tab',
  templateUrl: './provider-charts-tab.component.html',
  styleUrls: ['./provider-charts-tab.component.scss']
})
export class ProviderChartsTabComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  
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
    1, 
    Date(), 
    [
      "91-DIVOC Vaccine"
    ], 
    "R Peterson, MD", 
    true, 
    ["Edit", "Delete"]
  );

  providerOrders = [this.po1, this.po2]

}
