import { Component, OnInit, Output, EventEmitter, Input, Provider } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ProviderOrder } from '../../type/provider-order.type';
import { Timestamp } from '@firebase/firestore';

@Component({
  selector: 'app-order-form',
  templateUrl: './order-form.component.html',
  styleUrls: ['./order-form.component.scss']
})
export class OrderFormComponent implements OnInit {

  providerOrderForm = this.fb.group({
    order: ['', Validators.required],
    signature: ['', Validators.required]
  });

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
  }

  @Output() newOrderEvent = new EventEmitter<ProviderOrder>();

  addNewOrder() {
    // We assume nothing from the providerOrders array can be truly deleted, so use
    //  array length as provider order ID
    let newOrder = new ProviderOrder(
      Timestamp.fromDate(new Date()), 
      this.providerOrderForm.value.order, 
      this.providerOrderForm.value.signature, 
      true, 
      false);

    this.providerOrderForm.reset();

    // Emit the new provider order to provider-charts-tab, which calls addOrder(newOrder)
    this.newOrderEvent.emit(newOrder);
  }

}
