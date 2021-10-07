import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-emr-table',
  templateUrl: './emr-table.component.html',
  styleUrls: ['./emr-table.component.scss']
})
export class EmrTableComponent implements OnInit {

  constructor() { }

  @Input() columns: string[] = ["no columns"];
  @Input() data: string[] = ["no data"];

  ngOnInit(): void {
  }

}
