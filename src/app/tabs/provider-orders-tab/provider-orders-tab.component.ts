import { Component, Input, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Timestamp } from 'firebase/firestore';
import { ACTION_EDIT, ACTION_DELETE, ACTION_UNDO_DELETE, PROVIDER_ORDERS_FIELD } from 'src/app/global';
import { UserService } from 'src/app/services/user.service';
import { OrderEditDialogComponent } from 'src/app/tabs/provider-orders-tab/order-edit-dialog/order-edit-dialog.component';
import { TabComponent } from 'src/app/shared/tab.component';
import { ProviderOrder } from 'src/app/types/order.type';
import { ActionName, TableAction, TableEvent } from 'src/app/types/table-action.enum';
import { TableColumn } from 'src/app/types/table-column.type';
import { Update } from 'src/app/types/update.type';

@Component({
  selector: 'app-provider-orders-tab',
  templateUrl: './provider-orders-tab.component.html',
  styleUrls: ['./provider-orders-tab.component.scss'],
})
export class ProviderOrdersTabComponent extends TabComponent implements OnInit {
  @Input() providerOrders: ProviderOrder[] = [];

  constructor(private userService: UserService, public dialog: MatDialog) {
    super();
  }

  ngOnInit(): void {}

  addOrder(order: ProviderOrder) {
    this.providerOrders.push(order);
    this.updateProviderOrders();
  }

  editOrder(order: ProviderOrder) {
    const dialogRef = this.dialog.open(OrderEditDialogComponent, {
      data: order,
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((newOrder: ProviderOrder) => {
      if (newOrder) {
        let indexToRemove = this.providerOrders.findIndex((o) => o.id == order.id);
        this.providerOrders.splice(indexToRemove, 1, newOrder);
        this.updateProviderOrders();
      }
    });
  }

  deleteOrder(order: ProviderOrder) {
    this.providerOrders = this.providerOrders.filter((o) => {
      return o != order;
    });
    this.updateProviderOrders();
  }

  updateProviderOrders(): void {
    // Merge providerOrders array with empty array - this triggers the
    //  ngOnChanges() in the emr-table component, since pushing to an
    //  array is not seen as a change by onChanges()
    this.providerOrders = ([] as any[]).concat(this.providerOrders);
    this.updatePatient(PROVIDER_ORDERS_FIELD, this.providerOrders);
  }

  updatePatient(field: string, data: any[]): void {
    // Create new update object
    let update = new Update(field, data);

    // Reformat update to JSON
    update = JSON.parse(JSON.stringify(update));

    // Reformat datestrings in data to Timestamp
    update.data.forEach((obj: any) => {
      obj.dateCreated = Timestamp.fromMillis(obj.dateCreated.seconds * 1000);
      obj.startDate = Timestamp.fromMillis(obj.startDate.seconds * 1000);
      obj.endDate = Timestamp.fromMillis(obj.endDate.seconds * 1000);
    });

    this.updatePatientEvent.emit(update);
  }

  get isAdmin() {
    return this.userService.isCurrentUserAdmin;
  }
}
