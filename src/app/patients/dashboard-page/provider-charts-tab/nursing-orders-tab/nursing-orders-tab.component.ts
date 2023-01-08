import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { DialogService } from 'primeng/dynamicdialog';
import { NURSING_ORDERS_FIELD } from 'src/app/global';
import { PatientDashboardStore } from 'src/app/patients/state/dashboard-page.store';
import { HtmlDialogComponent } from 'src/app/shared/html-dialog/html-dialog.component';
import { Patient } from 'src/app/shared/models/patient.model';
import { Note } from 'src/app/shared/models/note.model';
import { toTitleCase } from 'src/app/shared/utils/string.util';
import { PatientDashboardTabComponent } from '../../dashboard-tab/dashboard-tab.component';
import { NoteDialogComponent } from '../note-dialog/note-dialog.component';

@Component({
  selector: 'app-nursing-orders-tab',
  templateUrl: './nursing-orders-tab.component.html',
  styleUrls: ['./nursing-orders-tab.component.scss'],
  providers: [DialogService],
})
export class NursingOrdersTabComponent extends PatientDashboardTabComponent implements OnInit {
  nursingOrders: Note[] = [];

  constructor(
    patientStore: PatientDashboardStore,
    store: Store,
    public dialogService: DialogService
  ) {
    super(patientStore, store);
    this.patient$.subscribe((patient: Patient) => {
      this.nursingOrders = patient.nursingOrders;
    });
  }

  ngOnInit(): void {
    this.stopLoading();
  }

  viewOrder(order: Note) {
    const dialogRef = this.dialogService.open(HtmlDialogComponent, {
      header: order.title,
      data: order,
      width: '50%',
    });
  }

  deleteOrder(order: Note) {
    this.nursingOrders = this.nursingOrders.filter((n) => {
      return n.id !== order.id;
    });
    this.updatePatientField(NURSING_ORDERS_FIELD, this.nursingOrders);
  }

  openOrderDialog(type: 'create' | 'edit', order?: Note) {
    const header = `${toTitleCase(type)} Order`;
    let data = order ? { type: type, note: order } : { type: type };

    const dialogRef = this.dialogService.open(NoteDialogComponent, {
      header: header,
      width: '90%',
      data: data,
    });

    dialogRef.onClose.subscribe((order: Note) => {
      if (order) {
        if (type === 'create') {
          this.nursingOrders.push(order);
        } else if (type === 'edit') {
          const indexToRemove = this.nursingOrders.findIndex((n) => n.id == order.id);
          this.nursingOrders.splice(indexToRemove, 1, order);
        }

        this.updatePatientField(NURSING_ORDERS_FIELD, this.nursingOrders);
      }
    });
  }
}
