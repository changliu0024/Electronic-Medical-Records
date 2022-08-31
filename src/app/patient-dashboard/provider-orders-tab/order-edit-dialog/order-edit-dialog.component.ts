import { Component, OnInit, ViewChild } from '@angular/core';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { OrderFormComponent } from 'src/app/patient-dashboard/provider-orders-tab/order-form/order-form.component';
import { ProviderOrder } from 'src/app/shared/models/provider-order.model';

@Component({
  selector: 'app-order-edit-dialog',
  templateUrl: './order-edit-dialog.component.html',
  styleUrls: ['./order-edit-dialog.component.scss'],
})
export class OrderEditDialogComponent implements OnInit {
  @ViewChild('orderForm') providerOrderForm!: OrderFormComponent;

  order!: ProviderOrder;

  constructor(public ref: DynamicDialogRef, public config: DynamicDialogConfig) {
    this.order = config.data;
  }

  ngOnInit(): void {}

  closeDialog(): void {
    this.ref.close();
  }

  /**
   *  Submit the order form and send the order data to the patient component
   */
  onSubmit() {
    this.order = this.providerOrderForm.getOrderFromForm();
    this.ref.close(this.order);
  }
}
