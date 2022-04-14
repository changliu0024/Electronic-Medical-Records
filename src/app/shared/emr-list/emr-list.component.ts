import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'emr-list',
  templateUrl: './emr-list.component.html',
  styleUrls: ['./emr-list.component.scss']
})
export class EmrListComponent implements OnInit {

  @Input() list!: any[];            // list to render within <ul>
  @Input() emptyText: string = "None";  // text to display if list has no items

  constructor() { }

  ngOnInit(): void {
  }

  get isEmpty() {
    return !(this.list && this.list.length > 0);
  }
}
