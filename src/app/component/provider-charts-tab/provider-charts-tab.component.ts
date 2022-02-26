import { Component, Input, OnInit } from '@angular/core';

import { TabComponent } from 'src/app/shared/tab.component';
import { ProviderOrder } from 'src/app/type/provider-order.type';
import { TableColumn } from 'src/app/type/table-column.type';
import { ProgressNotes } from 'src/app/type/progress-notes.type';
import { ActionName, TableAction, TableEvent } from 'src/app/type/table-action.enum';
import { elementEventFullName } from '@angular/compiler/src/view_compiler/view_compiler';

@Component({
  selector: 'app-provider-charts-tab',
  templateUrl: './provider-charts-tab.component.html',
  styleUrls: ['./provider-charts-tab.component.scss']
})
export class ProviderChartsTabComponent extends TabComponent implements OnInit {

  // Provider order table configurations
  columns: TableColumn[] = [
    new TableColumn("Day/Time", "date",
      (element: ProviderOrder) => {
        return element.currentDate.toDate()
      }
    ),
    new TableColumn("Medication", "medId",
    (element: ProviderOrder) => element.medId),
    new TableColumn("Dosage", "dosage",
    (element: ProviderOrder) => element.dosage),
    new TableColumn("Order", "order",
      (element: ProviderOrder) => element.order),
    new TableColumn("When to Give", "startDate",
      (element: ProviderOrder) => {
        return element.startDate.toDate()
      }
    ),
    new TableColumn("Latest to Give", "endDate",
    (element: ProviderOrder) => {
      return element.endDate.toDate()
    }
  ),
    new TableColumn("Signature", "signature", 
      (element: ProviderOrder) => element.signature),
    new TableColumn("Verified", "verified",
      (element: ProviderOrder) => element.verified),
  ];

  // Progress Notes tab (PN = Progress Notes)
  columnsPN: TableColumn[] = [
    new TableColumn("Day/Time", "date",
      (element: ProgressNotes) => {
        return element.date.toDate()
      }
    ),
    new TableColumn("Notes", "notes",
      (element: ProgressNotes) => element.notes),
    new TableColumn("Signature", "signature", 
      (element: ProgressNotes) => element.signature)
  ];

  actions: TableAction[] = [
    new TableAction("Edit", "edit"),
    new TableAction("Delete", "delete"),
  ];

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

  editOrder() {
    console.log("Edit")
  }

  addNote(note: ProgressNotes) {
    this.progressNotes.push(note);
    this.updateProgressNotes();
  }

  onActionClick(event: TableEvent) {
    if(event.action.name == ActionName.Edit) {
      // TODO: implement dialog to edit
    }
    else if(event.action.name == ActionName.Delete) {
      this.toggleDelete(event.data as ProviderOrder);
    }

    this.updateProviderOrders();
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