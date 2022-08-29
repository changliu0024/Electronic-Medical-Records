import { Component, OnInit, Provider } from '@angular/core';
import { OrderEditDialogComponent } from 'src/app/tabs/provider-orders-tab/order-edit-dialog/order-edit-dialog.component';
import { PatientDashboardTabComponent } from 'src/app/pages/patient-dashboard/tab.component';
import { PrnOrder, ProviderOrder, ScheduledOrder } from 'src/app/types/provider-order.type';
import { AuthService } from 'src/app/services/auth.service';
import { DialogService } from 'primeng/dynamicdialog';
import { PatientDashboardStore } from 'src/app/pages/patient-dashboard/state/patient-dashboard.store';
import { Patient } from 'src/app/types/patient.type';

@Component({
  selector: 'app-provider-orders-tab',
  templateUrl: './provider-orders-tab.component.html',
  styleUrls: ['./provider-orders-tab.component.scss'],
  providers: [DialogService],
})
export class ProviderOrdersTabComponent extends PatientDashboardTabComponent implements OnInit {
  scheduledOrders: ScheduledOrder[] = [];
  prnOrders: PrnOrder[] = [];
  providerOrders: ProviderOrder[] = [];

  constructor(patientStore: PatientDashboardStore, authService: AuthService, public dialogService: DialogService) {
    super(patientStore, authService);
    this.patient$.subscribe((patient: Patient) => {
      this.scheduledOrders = patient.scheduledOrders;
      this.prnOrders = patient.prnOrders;
      this.providerOrders = [...this.scheduledOrders, ...this.prnOrders];
    });
  }

  ngOnInit(): void {}

  addOrder(order: ProviderOrder) {
    if (order.isScheduled) {
      this.prnOrders.push(order);
      this.updatePatientField('scheduledOrders', this.scheduledOrders);
    } else if (order.isPRN) {
      this.prnOrders.push(order);
      this.updatePatientField('prnOrders', this.prnOrders);
    }
  }

  editOrder(order: ProviderOrder) {
    const dialogRef = this.dialogService.open(OrderEditDialogComponent, {
      header: 'Edit Order',
      data: order,
      width: '75%',
    });

    dialogRef.onClose.subscribe((newOrder: ProviderOrder) => {
      if (newOrder) {
        if (order.isScheduled && newOrder instanceof ScheduledOrder) {
          const indexToRemove = this.scheduledOrders.findIndex((o) => o.id == order.id);
          this.scheduledOrders.splice(indexToRemove, 1, newOrder);
          this.updatePatientField('scheduledOrders', this.scheduledOrders);
        } else if (order.isPRN && newOrder instanceof PrnOrder) {
          const indexToRemove = this.prnOrders.findIndex((o) => o.id == order.id);
          this.prnOrders.splice(indexToRemove, 1, newOrder);
          this.updatePatientField('prnOrders', this.prnOrders);
        }
      }
    });
  }

  deleteOrder(order: ProviderOrder) {
    if (order.isScheduled) {
      this.prnOrders = this.prnOrders.filter((o) => {
        return o != order;
      });
      this.updatePatientField('scheduledOrders', this.scheduledOrders);
    } else if (order.isPRN) {
      this.scheduledOrders = this.scheduledOrders.filter((o) => {
        return o != order;
      });
      this.updatePatientField('prnOrders', this.prnOrders);
    }
  }
}
