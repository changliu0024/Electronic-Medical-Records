import { Component, OnInit } from '@angular/core';
import { OrderEditDialogComponent } from 'src/app/patients/dashboard-page/provider-charts-tab/provider-orders-tab/order-edit-dialog/order-edit-dialog.component';
import { PatientDashboardTabComponent } from 'src/app/patients/dashboard-page/dashboard-tab/dashboard-tab.component';
import { ProviderOrder } from 'src/app/shared/models/provider-order.model';
import { DialogService } from 'primeng/dynamicdialog';
import { PatientDashboardStore } from 'src/app/patients/state/dashboard-page.store';
import { Patient } from 'src/app/shared/models/patient.model';
import { PROVIDER_ORDERS_FIELD } from 'src/app/global';
import { OrderViewDialogComponent } from './order-view-dialog/order-view-dialog.component';
import { Store } from '@ngrx/store';
import { toTitleCase } from 'src/app/shared/utils/string.util';

@Component({
  selector: 'app-provider-orders-tab',
  templateUrl: './provider-orders-tab.component.html',
  styleUrls: ['./provider-orders-tab.component.scss'],
  providers: [DialogService],
})
export class ProviderOrdersTabComponent extends PatientDashboardTabComponent implements OnInit {
  providerOrders: ProviderOrder[] = [];

  constructor(
    patientStore: PatientDashboardStore,
    store: Store,
    public dialogService: DialogService
  ) {
    super(patientStore, store);
    this.patient$.subscribe((patient: Patient) => {
      this.providerOrders = patient.providerOrders;
    });
  }

  ngOnInit(): void {}

  viewOrder(order: ProviderOrder) {
    this.dialogService.open(OrderViewDialogComponent, {
      header: 'View Order',
      data: order,
      width: '50%',
    });
  }

  deleteOrder(order: ProviderOrder) {
    this.providerOrders = this.providerOrders.filter((o) => {
      return o.id !== order.id;
    });
    this.updatePatientField(PROVIDER_ORDERS_FIELD, this.providerOrders);
  }

  openOrderDialog(type: 'create' | 'edit', order?: ProviderOrder) {
    const header = `${toTitleCase(type)} Order`;
    let data = order ? { type: type, order: order } : { type: type };

    const dialogRef = this.dialogService.open(OrderEditDialogComponent, {
      header: header,
      width: '90%',
      data: data,
    });

    dialogRef.onClose.subscribe((order: ProviderOrder) => {
      if (order) {
        if (type === 'create') {
          this.providerOrders.push(order);
        } else if (type === 'edit') {
          const indexToRemove = this.providerOrders.findIndex((n) => n.id == order.id);
          this.providerOrders.splice(indexToRemove, 1, order);
        }

        this.updatePatientField(PROVIDER_ORDERS_FIELD, this.providerOrders);
      }
    });
  }
}
