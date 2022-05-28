/**
 * Inspiration: https://stackblitz.com/edit/angular-reusable-table?file=src%2Fapp%2Fapp.component.ts
 * 
 * Reusable table component used throughout the app. Can customize the following: columns, data, actions,
 * and pagination.
 * 
 * The table assumes that input data is stored in an array [] object.
 */

import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { Router } from '@angular/router';
import { TableAction, TableEvent } from 'src/app/types/table-action.enum';
import { TableColumn } from 'src/app/types/table-column.type';

@Component({
  selector: 'app-emr-table',
  templateUrl: './emr-table.component.html',
  styleUrls: ['./emr-table.component.scss']
})
export class EmrTableComponent implements OnInit {

  /**
   * The data source used in the mat-table.
   */
  tableDataSource = new MatTableDataSource(([] as any[]));

  /**
   * The columns that are displayed in the table. This is different from the input
   * tableColumns, since this array may include columns that are added on to the
   * tableColumns array (e.g. the "actions" column).
   */
  displayedColumns: string[] = [];

  /**
   * A TableAction used to store the "Navigate" label and "navigate_next" icon.
   */
  navAction: TableAction = new TableAction("Navigate", "navigate_next");

  /**
   * Specifies the columns that will show up in the table.
   */
  @Input() tableColumns: TableColumn[] = [];

  /**
   * Specifies the table's buttons in the "actions" column.
   * 
   * Actions should be handled by the parent component. The table displays the buttons
   * labelled with each action's name and icon. When a button is clicked, the label and
   * the data from the row that the button is associated with is sent up to the parent component, 
   * (see the emitRowAction function). The parent component should implement a handler to
   * run logic based on what action was passed to it.
   * 
   * The parent component must handle the button clicks, since the emr-table has no access
   * to the data that the parent manages. If the buttons on the emr-table were to execute
   * functions instead, there would be no data to execute it on (since the parent components)
   * store the data.
   */
  @Input() tableActions: TableAction[] = [];

  /**
   * Sets the tableDataSource property to the data input from the parent component.
   */
  @Input() set tableData(data: any[]) {
    this.setTableDataSource(data);
  }

  // Cosmetic inputs

  /**
   * Flag indicating whether the table displays checkboxes in the leftmost column.
   */
  @Input() checked: boolean = false;

  /**
   * Flag indicating whether the table displays numbers in the leftmost column.
   */
  @Input() numbered: boolean = false;

  /**
   * Flag indicating whether the table is paginated.
   */
  @Input() paginated: boolean = false;

  /**
   * Table type is a specifier that enables the emr-table to render
   * certain aspects of the table depending on the value.
   * 
   * patient-list: make the table rows clickable
   * 
   * vitals: numbers outside of specified range are red
   */
  @Input() tableType: string = "none"

  /**
   * Emits data (e.g. action clicked) to the parent component.
   */
  @Output() rowAction: EventEmitter<any> = new EventEmitter<any>();

  /**
   * Emits when a checkbox has been checked.
   */
  @Output() checkboxAction: EventEmitter<any> = new EventEmitter<any>();

  /**
   * The MatPaginator component used to configure the table's paginator.
   */
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  /**
   * @param router Allows table to navigate to other routes if table is specified to be "patient-list" type.
   */
  constructor(private router: Router) {}

  /**
   * Determine which columns to show in the rendered table.
   * 
   * The additional columns that can be added are: the checkbox column, numbered column,
   * and actions column.
   */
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
   * Needed to re-render table if actions are passed based on user's role.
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

  /**
   * Sets the data source's paginator to the created paginator component.
   */
  ngAfterViewInit() {
    this.tableDataSource.paginator = this.paginator;
  }

  /**
   * @param data Data to pass to the tableDataSource property.
   */
  setTableDataSource(data: any) {
    this.tableDataSource = new MatTableDataSource<any>(data);
  }

  // Used to stop emitRowAction from affecting columns that need another click function
  stopPropagate(e: Event) {
    e.stopPropagation();
  }

  /**
   * @param data The data to emit up to the parent component.
   */
  emitCheckboxAction(data: any) {
    this.checkboxAction.emit(data)
  }


  /**
   * Emits a TableAction object containing the action and the data to act on to the 
   * parent component. When a button is clicked in the "Actions" column, the type 
   * of action is sent to the parent component for it to handle - the emr-table
   * does not carry out any actions itself.
   * 
   * @param action The action to emit up to the parent component.
   * @param data The data to emit up to the parent component.
   */
  emitRowAction(action: TableAction, data: any) {
    this.rowAction.emit(new TableEvent(action, data));
  }
}