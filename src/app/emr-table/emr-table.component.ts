import { Component, Input, OnInit } from '@angular/core';

import { ProviderOrder } from '../provider-order';

@Component({
  selector: 'app-emr-table',
  templateUrl: './emr-table.component.html',
  styleUrls: ['./emr-table.component.scss']
})
export class EmrTableComponent implements OnInit {

  constructor() { }

  @Input() columns: string[] = ["no columns"];
  @Input() data: any[] = [];

  ngOnInit(): void {
  }

}
