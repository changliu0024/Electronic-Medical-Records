import { Component, OnInit } from '@angular/core';
import { DialogService } from 'primeng/dynamicdialog';
import { Observable } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { PatientDashboardStore } from 'src/app/pages/patient-dashboard/state/patient-dashboard.store';
import { Patient } from 'src/app/types/patient.type';
import { ProviderOrder } from 'src/app/types/provider-order.type';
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
  orders: ProviderOrder[] = [];

  constructor(private patientStore: PatientDashboardStore, private dialogService: DialogService) {
    this.patient$.subscribe((patient) => {
      this.patient = patient;
      this.orders = patient.providerOrders.filter((order) => order.isPRN);
    });
  }

  ngOnInit(): void {}

  openAdministerMedDialog(order: ProviderOrder): void {
    this.dialogService.open(AdministerMedDialogComponent, {
      header: `Administering medication for: ${this.patient.getNameFirstMiddleLast()}`,
      data: { patient: this.patient, order: order },
      width: '75%',
      closable: false,
    });
  }
}
