import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { OrderFormComponent } from 'src/app/component/order-form/order-form.component';
import { Order } from 'src/app/type/appointment.type';

@Component({
  selector: 'app-order-edit-dialog',
  templateUrl: './order-edit-dialog.component.html',
  styleUrls: ['./order-edit-dialog.component.scss']
})
export class OrderEditDialog implements OnInit {

  title = "Update Order";

  @ViewChild('orderForm') providerOrderForm!: OrderFormComponent; 

  constructor(public dialogRef: MatDialogRef<OrderEditDialog>,
    @Inject(MAT_DIALOG_DATA) public order: Order,
    private fb: FormBuilder) {}

  ngOnInit(): void {
  }

  /**
   * @description Submit the order form and send the order data to the patient component
   */
  onSubmit() {
    this.order = this.providerOrderForm.getOrderFromForm();
    this.dialogRef.close(this.order);
  }
}
