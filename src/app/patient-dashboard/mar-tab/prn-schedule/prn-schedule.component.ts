import { Component, OnInit } from '@angular/core';
import { DialogService } from 'primeng/dynamicdialog';
import { Observable } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { PatientDashboardStore } from 'src/app/patient-dashboard/state/patient-dashboard.store';
import { Patient } from 'src/app/shared/models/patient.model';
import { ProviderOrder } from 'src/app/shared/models/provider-order.model';
import { AdministerMedDialogComponent } from '../administer-med-dialog/administer-med-dialog.component';

@Component({
  selector: 'app-prn-schedule',
  templateUrl: './prn-schedule.component.html',
  styleUrls: ['./prn-schedule.component.scss'],
  providers: [DialogService],
})
export class PrnScheduleComponent implements OnInit {
  patient$: Observable<Patient> = this.patientStore.patient$.pipe(takeUntil(this.patientStore.destroy$));
  patient: Patient = new Patient();
  displayedOrders: ProviderOrder[] = [];

  constructor(private patientStore: PatientDashboardStore, private dialogService: DialogService) {
    this.patient$.subscribe((patient) => {
      this.patient = patient;
      this.displayedOrders = patient.providerOrders.filter((order) => order.isPRN);
    });
  }

  ngOnInit(): void {}

  openAdministerMedDialog(order: ProviderOrder): void {
    const dialogRef = this.dialogService.open(AdministerMedDialogComponent, {
      header: `Administering medication for: ${this.patient.getNameFirstMiddleLast()}`,
      data: { patient: this.patient, order: order },
      width: '75%',
      closable: false,
    });

    dialogRef.onClose.subscribe((res: { order: ProviderOrder; administered: boolean }) => {
      if (res.order && res.administered) {
        let indexToSplice = this.patient.providerOrders.findIndex((o) => o.id == order.id);
        this.patient.providerOrders.splice(indexToSplice, 1, order);
        this.patientStore.setField({ field: 'providerOrders', data: this.patient.providerOrders });
      }
    });
  }
}
