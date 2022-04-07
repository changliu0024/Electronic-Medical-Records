import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Timestamp } from 'firebase/firestore';
import { Order } from 'src/app/type/appointment.type';

export interface OrderEditDialogData {
  medId: string, 
  medName: string,
  route: string,
  dosage: string,
  quantity: number,
  order: string,
  startDate: Date,
  signature: string,
}

@Component({
  selector: 'app-order-edit-dialog',
  templateUrl: './order-edit-dialog.component.html',
  styleUrls: ['./order-edit-dialog.component.scss']
})
export class OrderEditDialog implements OnInit {

  title = "Update Order";
  data: OrderEditDialogData = {
    medId: "", 
    medName: "",
    route: "",
    dosage: "",
    quantity: 0,
    order: "",
    startDate: new Date(),
    signature: "",
  };

  constructor(public dialogRef: MatDialogRef<OrderEditDialog>,
    @Inject(MAT_DIALOG_DATA) public order: Order,
    private fb: FormBuilder) { 
      this.toDialogData();
  }

  ngOnInit(): void {
  }

  onSubmit() {
    this.toOrder();
    this.dialogRef.close(this.order);
  }

  toDialogData() {
    this.data.medId = this.order.medId,
    this.data.medName = this.order.medName,
    this.data.route = this.order.route,
    this.data.dosage = this.order.dosage,
    this.data.quantity = this.order.quantity,
    this.data.order = this.order.order,
    this.data.startDate = this.order.startDate.toDate(),
    this.data.signature = this.order.signature
  }

  toOrder() {
    this.order.medId = this.data.medId,
    this.order.medName = this.data.medName,
    this.order.route = this.data.route,
    this.order.dosage = this.data.dosage,
    this.order.quantity = this.data.quantity,
    this.order.order = this.data.order,
    this.order.startDate = Timestamp.fromDate(this.data.startDate),
    this.order.signature = this.data.signature
  }

}
