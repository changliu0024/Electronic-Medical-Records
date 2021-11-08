/**
 * emr-table.component.ts
 * 
 * Inspiration: https://stackblitz.com/edit/angular-reusable-table?file=src%2Fapp%2Fapp.component.ts
 * 
 * Reusable table component. Can customize the following:
 *    o Columns
 *    o Data
 *    o Actions
 *    o Pagination
 * 
 * The table assumes that input data is stored in an array [] object.
 */

import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { TableColumn } from 'src/app/interface/table-column.model';

@Component({
  selector: 'app-emr-table',
  templateUrl: './emr-table.component.html',
  styleUrls: ['./emr-table.component.scss']
})
export class EmrTableComponent implements OnInit {

  public tableDataSource = new MatTableDataSource(([] as any[]));
  public displayedColumns: string[] = [];

  @Input() tableColumns: TableColumn[] = [];
  @Input() tableActions: string[] = [];
  @Input() set tableData(data: any[]) {
    this.setTableDataSource(data);
  }

  @Output() rowAction: EventEmitter<any> = new EventEmitter<any>();

  constructor() {}

  ngOnInit(): void {
    const columnNames = this.tableColumns.map((tableColumn: TableColumn) => tableColumn.name);
    if (this.tableActions.length > 0) {
      this.displayedColumns = [...columnNames, "actions"]
    } else {
      this.displayedColumns = columnNames;
    }
  }

  setTableDataSource(data: any) {
    this.tableDataSource = new MatTableDataSource<any>(data);
  }

  toggleDelete(element: any) {
    element.deleted = !element.deleted;
    this.emitRowAction();
  }

  emitRowAction() {
    this.rowAction.emit();
  }
}