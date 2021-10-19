import { Component, Input, OnInit, SimpleChange } from '@angular/core';
import { ProviderOrder } from '../../interface/provider-order';

@Component({
  selector: 'app-emr-table',
  templateUrl: './emr-table.component.html',
  styleUrls: ['./emr-table.component.scss']
})
export class EmrTableComponent implements OnInit {

  @Input() columns: string[] = ["no columns"];
  @Input() data: any[] = [];

  constructor() { }

  ngOnInit(): void {
  }

  // Updates component if the "data" param changes
  ngOnChanges(changes: SimpleChange) {
  }

  deleteOrder(order: ProviderOrder) {
    this.data = this.data.filter((o) => {
      return o.id != order.id;
    })
  }

}
