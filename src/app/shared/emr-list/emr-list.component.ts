import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'emr-list',
  templateUrl: './emr-list.component.html',
  styleUrls: ['./emr-list.component.scss']
})
export class EmrListComponent implements OnInit {

  @Input() list!: any[];

  constructor() { }

  ngOnInit(): void {
  }

}
