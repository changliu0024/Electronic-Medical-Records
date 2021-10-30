import { Component, OnInit, Output, EventEmitter, Provider } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ProviderOrder } from '../../interface/provider-order';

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
    let orders = this.providerOrderForm.value.order.split("\n").filter(String);

    let newOrder = new ProviderOrder(
      3, new Date(), orders, this.providerOrderForm.value.signature, true, []);

    this.providerOrderForm.reset();
    this.newOrderEvent.emit(newOrder);
  }

}
