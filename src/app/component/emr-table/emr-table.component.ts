/**
 * EmrTable component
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

import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { Router } from '@angular/router';
import { TableAction, TableEvent } from 'src/app/type/table-action.enum';
import { TableColumn } from 'src/app/type/table-column.type';

@Component({
  selector: 'app-emr-table',
  templateUrl: './emr-table.component.html',
  styleUrls: ['./emr-table.component.scss']
})
export class EmrTableComponent implements OnInit {

  tableDataSource = new MatTableDataSource(([] as any[]));
  displayedColumns: string[] = [];
  navAction: TableAction = new TableAction("Navigate", "navigate_next");

  // Specifies the table's columns
  @Input() tableColumns: TableColumn[] = [];

  // Specifies the table's buttons in the actions column - actions should be handled
  //  by the parent component (see emitRowAction function for more detail)
  @Input() tableActions: TableAction[] = [];

  @Input() set tableData(data: any[]) {
    this.setTableDataSource(data);
  }

  // Cosmetic inputs
  @Input() checked: boolean = false;
  @Input() numbered: boolean = false;
  @Input() paginated: boolean = false;

  /**
   * Table type is a specifier that enables the emr-table to render
   * certain aspects of the table depending on the value.
   * 
   * patient-list: make the table rows clickable
   * vitals: numbers outside of specified range are red
   */
  @Input() tableType: string = "none"

  // Place checkbox next to tablerow
  @Input() checkbox: boolean = false;

  // Event emitter to emit something to the parent component.
  @Output() rowAction: EventEmitter<any> = new EventEmitter<any>();
  @Output() checkboxAction: EventEmitter<any> = new EventEmitter<any>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  /**
   * Default constructor
   * 
   * @param router Allows table to navigate to other routes if table
   *                is specified to be "patient-list" type
   */
  constructor(private router: Router) {}

  ngOnInit(): void {
    this.displayedColumns = this.tableColumns.map((tableColumn: TableColumn) => tableColumn.name);

    // Display a "No." column if the table is specified to be numbered
    if (this.checked) {
      this.displayedColumns = ["check", ...this.displayedColumns]
    }

    if (this.numbered) {
      this.displayedColumns = ["index", ...this.displayedColumns];
    }

    // Display an "Actions" column if the table is passed a non-empty array of TableActions
    if (this.tableActions.length > 0) {
      this.displayedColumns = [...this.displayedColumns, "actions"]
    } 
  }

  /**
   * Needed to re-render table if actions are passed based on user's role
   */
  ngOnChanges() {
    // Display an "Actions" column if the table is passed a non-empty array of TableActions
    if (this.tableActions.length > 0) {
      // Check if table already has an "actions column"
      if(this.displayedColumns.indexOf("actions") == -1) {
        this.displayedColumns = [...this.displayedColumns, "actions"];
      }
    }
    else {
      this.displayedColumns.pop();    // remove the "actions" from the columns array
    }
  }

  ngAfterViewInit() {
    this.tableDataSource.paginator = this.paginator;
  }

  setTableDataSource(data: any) {
    this.tableDataSource = new MatTableDataSource<any>(data);
  }

  // Used to stop emitRowAction from affecting columns that need another click function
  stopPropagate(e: Event) {
    e.stopPropagation();
  }

  emitCheckboxAction(data: any) {
    this.checkboxAction.emit(data)
  }

  // Emits a TableAction object containing the action and the data to act on to the 
  //  parent component. When a button is clicked in the "Actions" column, the type
  //  of action is sent to the parent component for it to handle - the emr-table
  //  does not carry out any actions itself.
  emitRowAction(action: TableAction, data: any) {
    this.rowAction.emit(new TableEvent(action, data));
  }
}