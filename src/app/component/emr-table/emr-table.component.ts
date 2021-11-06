import { Component, EventEmitter, Input, OnInit, Output, SimpleChange } from '@angular/core';
import { ProviderOrder } from '../../interface/provider-order';

@Component({
  selector: 'app-emr-table',
  templateUrl: './emr-table.component.html',
  styleUrls: ['./emr-table.component.scss']
})
export class EmrTableComponent implements OnInit {

  @Input() columns: string[] = ["no columns"];
  @Input() data: any[] = [];

  @Output() changeOrderEvent = new EventEmitter<boolean>();

  constructor() { }

  ngOnInit(): void {
  }

  // Updates component if the "data" param changes
  ngOnChanges(changes: SimpleChange) {
  }

  toggleDeleteOrder(order: ProviderOrder) {
    order.deleted = !order.deleted;
    this.changeOrderEvent.emit();
  }
}
