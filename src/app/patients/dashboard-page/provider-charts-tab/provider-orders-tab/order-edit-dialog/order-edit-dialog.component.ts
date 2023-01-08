import { AfterViewInit, ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { OrderFormComponent } from 'src/app/patients/dashboard-page/provider-charts-tab/provider-orders-tab/order-form/order-form.component';
import { ProviderOrder } from 'src/app/shared/models/provider-order.model';

@Component({
  selector: 'app-order-edit-dialog',
  templateUrl: './order-edit-dialog.component.html',
  styleUrls: ['./order-edit-dialog.component.scss'],
})
export class OrderEditDialogComponent implements OnInit, AfterViewInit {
  @ViewChild('orderForm') providerOrderForm!: OrderFormComponent;

  type: string;
  order: ProviderOrder | undefined;

  constructor(
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig,
    private cdRef: ChangeDetectorRef
  ) {
    this.type = config.data.type;
    this.order = config.data.order;
  }

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.cdRef.detectChanges();
  }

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

  get btnLabel() {
    return this.type === 'create' ? 'Create' : 'Update';
  }

  get isFormValid() {
    if (this.providerOrderForm !== undefined && this.providerOrderForm !== null) {
      return this.providerOrderForm.form.valid;
    }
    return false;
  }
}
