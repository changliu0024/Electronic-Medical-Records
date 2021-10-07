import { Component, OnInit } from '@angular/core';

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

  data: any[] = [
    {day: "Tuesday", time: "8:00 PM", orders: [
      "Discharge today", 
      "Patient to attend Alcoholic Anonymous (AA)",
      "Disulifiram 500 mg per day for 14 days",
      "Schedule follow-up appointment in 10 days"
    ], signature: "R Peterson, MD", verified: true,
    actions: true}
  ];

}
