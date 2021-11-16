import { Component, Input, OnInit } from '@angular/core';
import { Update } from 'src/app/services/update';
import { Timestamp } from '@firebase/firestore';

import { ProviderOrder } from '../../interface/provider-order';
import { TabComponent } from 'src/app/base/tab.component';
import { TableColumn } from 'src/app/interface/table-column.model';
import { MatTableDataSource } from '@angular/material/table';
import { ProgressNotes } from 'src/app/interface/progress-notes.model';

@Component({
  selector: 'app-provider-charts-tab',
  templateUrl: './provider-charts-tab.component.html',
  styleUrls: ['./provider-charts-tab.component.scss']
})
export class ProviderChartsTabComponent extends TabComponent implements OnInit {

  // Provider order table configurations
  public columns: TableColumn[] = [
    new TableColumn("Day/Time", "date",
      (element: any) => {
        return element.date.toDate()
      }
    ),
    new TableColumn("Orders", "orders",
      (element: any) => `${element['orders']}`),
    new TableColumn("Signature", "signature", 
      (element: any) => `${element['signature']}`),
    new TableColumn("Verified", "verified",
      (element: any) => `${element['verified']}`),
  ];

  // Progress Notes tab (PN = Progress Notes)
  public columnsPN: TableColumn[] = [
    new TableColumn("Day/Time", "date",
      (element: any) => {
        return element.date.toDate()
      }
    ),
    new TableColumn("Notes", "notes",
      (element: any) => `${element['notes']}`),
    new TableColumn("Signature", "signature", 
      (element: any) => `${element['signature']}`)
  ];

  public actions: string[] = ["edit", "delete"];

  @Input() providerOrders: ProviderOrder[] = [];
  @Input() progressNotes: ProgressNotes[] = [];

  constructor() { 
    super();
  }

  ngOnInit(): void {
  }

  addOrder(order: ProviderOrder) {
    this.providerOrders.push(order);
    this.updateProviderOrders()
  }

  addNote(note: ProgressNotes) {
    this.progressNotes.push(note);
    this.updateProgressNotes();
  }
  updateProviderOrders(): void {
    // Merge providerOrders array with empty array - this triggers the
    //  ngOnChanges() in the emr-table component, since pushing to an
    //  array is not seen as a change by onChanges()
    this.providerOrders = ([] as any[]).concat(this.providerOrders);
    this.updatePatient("providerOrders", this.providerOrders);
  }

  updateProgressNotes(): void {
    // Merge progressNotes array with empty array - this triggers the
    //  ngOnChanges() in the emr-table component, since pushing to an
    //  array is not seen as a change by onChanges()
    this.progressNotes = ([] as any[]).concat(this.progressNotes);
    this.updatePatient("progressNotes", this.progressNotes);
  }
}
