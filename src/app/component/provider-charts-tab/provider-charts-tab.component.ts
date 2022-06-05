import { Component, Input, OnInit } from '@angular/core';
import { TabComponent } from 'src/app/shared/tab.component';
import { TableColumn } from 'src/app/types/table-column.type';
import { ProviderOrder } from 'src/app/types/order.type';
import { ProgressNotes } from 'src/app/types/progress-notes.type';
import { ActionName, TableAction, TableEvent } from 'src/app/types/table-action.enum';
import { Update } from 'src/app/types/update.type';
import { Timestamp } from 'firebase/firestore';
import { Patient } from 'src/app/types/patient.type';
import { UserService } from 'src/app/services/user.service';
import { MatDialog } from '@angular/material/dialog';
import { OrderEditDialog } from 'src/app/shared/order-edit-dialog/order-edit-dialog.component';
import { deleteActionName, editActionName, progressNotesField, providerOrdersField, undoDeleteActionName } from 'src/app/global';

@Component({
  selector: 'app-provider-charts-tab',
  templateUrl: './provider-charts-tab.component.html',
  styleUrls: ['./provider-charts-tab.component.scss']
})
export class ProviderChartsTabComponent extends TabComponent implements OnInit {

  // Provider order table configurations
  columns: TableColumn[] = [
    new TableColumn("Medication", "medName",
      (element: ProviderOrder) => element.medName),
    new TableColumn("Dosage", "dosage",
      (element: ProviderOrder) => element.dosage),
    new TableColumn("Quantity Given", "quantityGiven",
      (element: ProviderOrder) => element.quantityGiven),
    new TableColumn("Quantity", "quantity",
      (element: ProviderOrder) => element.quantity),
    new TableColumn("Route", "route",
      (element: ProviderOrder) => element.route),
    new TableColumn("Order", "order",
      (element: ProviderOrder) => element.order),
    new TableColumn("When to Give", "startDate",
      (element: ProviderOrder) => {
        return this.getDateString(element.startDate.toDate());
      }),
    new TableColumn("Latest to Give", "endDate",
    (element: ProviderOrder) => {
      return this.getDateString(element.endDate.toDate());
    }),
    new TableColumn("Signature", "signature", 
      (element: ProviderOrder) => element.signature),
    new TableColumn("Administered", "administered",
      (element: ProviderOrder) => element.getAdministeredString()),
  ];

  // Progress Notes tab (PN = Progress Notes)
  columnsPN: TableColumn[] = [
    new TableColumn("Created", "date",
      (element: ProgressNotes) => {
        return this.getDateString(element.date.toDate());
      }
    ),
    new TableColumn("Notes", "notes",
      (element: ProgressNotes) => element.notes),
    new TableColumn("Signature", "signature",
      (element: ProgressNotes) => element.signature)
  ];

  actions: TableAction[] = [];

  @Input() providerOrders: ProviderOrder[] = [];
  @Input() progressNotes: ProgressNotes[] = [];
  @Input() historyAndPhysical: Patient = new Patient();

  constructor(private userService: UserService,
    public dialog: MatDialog) {
    super();
    if(this.userService.isCurrentUserAdmin) {
      this.columns.push(
        new TableColumn("Created", "createdDate",
        (element: ProviderOrder) => {
          return this.getDateString(element.dateCreated.toDate());
        })
      )
    }
  }

  ngOnChanges(): void {
    // EMR table only has actions if user is admin
    if (this.isAdmin) {
      this.actions = [
        new TableAction(editActionName, "edit"),
        new TableAction(deleteActionName, "delete", undoDeleteActionName, "undo"),
      ]
    }
    else {
      this.actions = []
    }
    
    this.stopLoading();
  }

  onActionClick(event: TableEvent) {
    if (event.action.name == ActionName.Edit) {
      this.editOrder(event.data as ProviderOrder);
    }
    else if (event.action.name == ActionName.Delete) {
      this.providerOrders = this.providerOrders.filter((order) => {
        return order != event.data as ProviderOrder;
      })
    }

    this.updateProviderOrders();
  }

  addOrder(order: ProviderOrder) {
    this.providerOrders.push(order);
    this.updateProviderOrders()
  }

  editOrder(order: ProviderOrder) {
    const dialogRef = this.dialog.open(OrderEditDialog, {
      data: order,
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((newOrder: ProviderOrder) => {
      if(newOrder) {
        let indexToRemove = this.providerOrders.findIndex(o => o.id == order.id)
        this.providerOrders.splice(indexToRemove, 1, newOrder)
        this.updateProviderOrders();
      }
    })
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
    this.updatePatient(providerOrdersField, this.providerOrders);
  }

  updateProgressNotes(): void {
    // Merge progressNotes array with empty array - this triggers the
    //  ngOnChanges() in the emr-table component, since pushing to an
    //  array is not seen as a change by onChanges()
    this.progressNotes = ([] as any[]).concat(this.progressNotes);
    super.updatePatient(progressNotesField, this.progressNotes);
  }

  updatePatient(field: string, data: any[]): void {
    // Create new update object
    let update = new Update(field, data);

    // Reformat update to JSON
    update = JSON.parse(JSON.stringify(update))

    // Reformat datestrings in data to Timestamp
    update.data.forEach((obj: any) => {
      obj.dateCreated = Timestamp.fromMillis(obj.dateCreated.seconds * 1000)
      obj.startDate = Timestamp.fromMillis(obj.startDate.seconds * 1000);
      obj.endDate = Timestamp.fromMillis(obj.endDate.seconds * 1000);
    });

    this.updatePatientEvent.emit(update);
  }

  get isAdmin() {
    return this.userService.isCurrentUserAdmin;
  }
}