import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PatientDashboardTabComponent } from 'src/app/pages/patient-dashboard/tab.component';
import { WARN } from 'src/app/global';
import { ToastService } from 'src/app/shared/services/toast.service';
import { UntypedFormControl } from '@angular/forms';
import { AuthService } from 'src/app/shared/services/auth.service';
import { Patient } from 'src/app/types/patient.type';
import { PatientDashboardStore } from 'src/app/pages/patient-dashboard/state/patient-dashboard.store';
import { ProviderOrder } from 'src/app/types/provider-order.type';

@Component({
  selector: 'app-mar-tab',
  templateUrl: './mar-tab.component.html',
  styleUrls: ['./mar-tab.component.scss'],
})
export class MarTabComponent extends PatientDashboardTabComponent implements OnInit {
  /**
   * Flag indicating if the user has scanned the barcode of the patient.
   * This is set to true if the user is an admin.
   */
  isVerified: boolean;

  /**
   * The current patient's MRN.
   */
  wristbandId: UntypedFormControl = new UntypedFormControl('');

  patientMrn: string = '';

  constructor(
    patientStore: PatientDashboardStore,
    authService: AuthService,
    public dialog: MatDialog,
    private toastService: ToastService
  ) {
    super(patientStore, authService);

    this.patient$.subscribe((patient: Patient) => {
      this.patientMrn = patient.mrn;
    });

    // Skip verifying patient if current user is admin
    this.isVerified = this.isAdmin;
  }

  ngOnInit(): void {
    this.stopLoading();
  }

  verify() {
    this.isVerified = this.patientMrn == this.wristbandIdFormControl.value;
    if (!this.isVerified) {
      this.toastService.clear();
      this.toastService.addOne({
        severity: WARN,
        detail: 'Wristband ID does not match patient MRN!',
        life: 3000,
      });
    }
  }

  get wristbandIdFormControl(): UntypedFormControl {
    return this.wristbandId;
  }
}
