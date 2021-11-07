// Inspiration: https://stackblitz.com/edit/angular-reusable-table?file=src%2Fapp%2Fapp.component.ts

import { ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output, SimpleChange, ViewChild } from '@angular/core';
import { MatPaginator, MatPaginatorIntl } from '@angular/material/paginator';
import { MatSort, Sort } from '@angular/material/sort';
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

  // Updates component if the "data" param changes
  ngOnChanges(changes: SimpleChange) {
  }

  setTableDataSource(data: any) {
    this.tableDataSource = new MatTableDataSource<any>(data);
  }

  toggleDelete(element: any) {
    element.deleted = !element.deleted;
    this.emitRowAction(this.tableDataSource);
  }

  emitRowAction(data: any) {
    this.rowAction.emit(data);
  }
}

// <table mat-table [dataSource]="data">
//   <ng-container matColumnDef="daytime">
//     <th mat-header-cell *matHeaderCellDef> Day/Time </th>

//     <td mat-cell *matCellDef="let datum">
//       <!-- If order is deleted, put strikethrough through it -->
//       <s *ngIf="datum.deleted; else show_not_deleted_date">
//         {{datum.date.toDate()}}
//       </s>
//       <!-- If not, display date text normally -->
//       <ng-template #show_not_deleted_date>{{datum.date.toDate()}}</ng-template>
//     </td>
//   </ng-container>

//   <ng-container matColumnDef="orders">
//     <th mat-header-cell *matHeaderCellDef> Orders </th>
    // <td mat-cell *matCellDef="let datum">
    //   <!-- If order is deleted, put strikethrough through it -->
    //   <s *ngIf="datum.deleted; else show_not_deleted_orders">
    //     {{datum.orders}}
    //   </s>
    //   <!-- If not, display order text normally -->
    //   <ng-template #show_not_deleted_orders>{{datum.orders}}</ng-template>
    // <!-- <ol>
    //     <li *ngFor="let order of datum.orders">{{order}}</li>
    //   </ol> -->
    // </td>
//   </ng-container>

//   <ng-container matColumnDef="signature">
//     <th mat-header-cell *matHeaderCellDef> Signature </th>
//     <td mat-cell *matCellDef="let datum">
//       <!-- If order is deleted, put strikethrough through it -->
//       <s *ngIf="datum.deleted; else show_not_deleted_signature">
//         {{datum.signature}}
//       </s>
//       <!-- If not, display date text normally -->
//       <ng-template #show_not_deleted_signature>{{datum.signature}}</ng-template>
//     </td>
//   </ng-container>

//   <ng-container matColumnDef="verified">
//     <th mat-header-cell *matHeaderCellDef> Verified </th>
//     <td mat-cell *matCellDef="let datum">
//       <!-- If order is deleted, put strikethrough through it -->
//       <s *ngIf="datum.deleted; else show_not_deleted_verified">
//         {{datum.verified}}
//       </s>
//       <!-- If not, display date text normally -->
//       <ng-template #show_not_deleted_verified>{{datum.verified}}</ng-template>
//     </td>
//   </ng-container>

//   <ng-container matColumnDef="actions">
    // <th mat-header-cell *matHeaderCellDef> Actions </th>
    // <td mat-cell *matCellDef="let datum">
    //   <button mat-icon-button [matMenuTriggerFor]="menu" aria-label="Show actions">
    //     <mat-icon>more_vert</mat-icon>
    //   </button>
    //   <mat-menu #menu="matMenu">
    //     <button mat-menu-item [disabled]="datum.deleted">
    //       <mat-icon>edit</mat-icon>
    //       <span>Edit</span>
    //     </button>

    //     <!-- Show delete button if order is not deleted; else show "undo delete" button -->
    //     <ng-container *ngIf="!datum.deleted; else show_undo_delete">
    //       <button mat-menu-item (click)="toggleDeleteOrder(datum)">
    //         <mat-icon>delete</mat-icon>
    //         <span>Delete</span>
    //       </button>
    //     </ng-container>
    //     <ng-template #show_undo_delete>
    //       <button mat-menu-item (click)="toggleDeleteOrder(datum)">
    //         <mat-icon>undo</mat-icon>
    //         <span>Undo Delete</span>
    //       </button>
    //     </ng-template>

    //   </mat-menu>
//     </td>
//   </ng-container>



//   <tr mat-header-row *matHeaderRowDef="columns"></tr>
//   <tr mat-row *matRowDef="let row; columns: columns"></tr>
// </table> 
