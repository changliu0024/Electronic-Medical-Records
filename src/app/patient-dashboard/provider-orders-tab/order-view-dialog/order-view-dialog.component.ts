import { Component, OnInit } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { ProviderOrder } from 'src/app/shared/models/provider-order.model';

@Component({
  selector: 'app-order-view-dialog',
  templateUrl: './order-view-dialog.component.html',
  styleUrls: ['./order-view-dialog.component.scss'],
})
export class OrderViewDialogComponent implements OnInit {
  order: ProviderOrder;

  constructor(public ref: DynamicDialogRef, public config: DynamicDialogConfig) {
    this.order = config.data as ProviderOrder;
  }

  ngOnInit(): void {}

  closeDialog() {
    this.ref.close();
  }
}
