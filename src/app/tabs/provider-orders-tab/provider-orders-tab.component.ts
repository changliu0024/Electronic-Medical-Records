import { Component, Input, OnInit } from '@angular/core';
import { Timestamp } from 'firebase/firestore';
import { PRN_ORDERS_FIELD } from 'src/app/global';
import { OrderEditDialogComponent } from 'src/app/tabs/provider-orders-tab/order-edit-dialog/order-edit-dialog.component';
import { PatientDashboardTabComponent } from 'src/app/pages/patient-dashboard/tab.component';
import { PrnOrder, ProviderOrder } from 'src/app/types/provider-order.type';
import { Update } from 'src/app/types/update.type';
import { AuthService } from 'src/app/services/auth.service';
import { DialogService } from 'primeng/dynamicdialog';
import { PatientDashboardStore } from 'src/app/pages/patient-dashboard/state/patient-dashboard.store';

@Component({
  selector: 'app-provider-orders-tab',
  templateUrl: './provider-orders-tab.component.html',
  styleUrls: ['./provider-orders-tab.component.scss'],
  providers: [DialogService],
})
export class ProviderOrdersTabComponent extends PatientDashboardTabComponent implements OnInit {
  @Input() providerOrders: ProviderOrder[] = [];

  constructor(
    private patientStore: PatientDashboardStore,
    private authService: AuthService,
    public dialogService: DialogService
  ) {
    super(patientStore);
  }

  ngOnInit(): void {
    console.log(this.providerOrders);
  }

  addOrder(order: PrnOrder) {
    this.providerOrders.push(order);
    this.updateProviderOrders();
  }

  editOrder(order: PrnOrder) {
    const dialogRef = this.dialogService.open(OrderEditDialogComponent, {
      header: 'Edit Order',
      data: order,
      width: '75%',
    });

    dialogRef.onClose.subscribe((newOrder: PrnOrder) => {
      if (newOrder) {
        let indexToRemove = this.providerOrders.findIndex((o) => o.id == order.id);
        this.providerOrders.splice(indexToRemove, 1, newOrder);
        this.updateProviderOrders();
      }
    });
  }

  deleteOrder(order: PrnOrder) {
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
    this.updatePatient(PRN_ORDERS_FIELD, this.providerOrders);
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
    return this.authService.isCurrentUserAdmin;
  }
}
