import { Component, Input, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PatientDashboardTabComponent } from 'src/app/pages/patient-dashboard/tab.component';
import { WARN } from 'src/app/global';
import { ToastService } from 'src/app/services/toast.service';
import { UntypedFormControl } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';
import { Patient } from 'src/app/types/patient.type';
import { PatientDashboardStore } from 'src/app/pages/patient-dashboard/state/patient-dashboard.store';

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

  @Input() currentPatient!: Patient;

  constructor(
    private patientStore: PatientDashboardStore,
    public dialog: MatDialog,
    private authService: AuthService,
    private toastService: ToastService
  ) {
    super(patientStore);
    // Skip verifying patient if current user is admin
    this.isVerified = this.authService.isCurrentUserAdmin;
  }

  ngOnInit(): void {
    this.stopLoading();
  }

  verify() {
    this.isVerified = this.currentPatient.mrn == this.wristbandIdFormControl.value;
    if (!this.isVerified) {
      this.toastService.clear();
      this.toastService.addOne({
        severity: WARN,
        detail: 'Wristband ID does not match patient MRN!',
        life: 3000,
      });
    }
  }

  /**
   * @returns whether or not current user has admin role
   */
  get isAdmin(): boolean {
    return this.authService.isCurrentUserAdmin;
  }

  get wristbandIdFormControl(): UntypedFormControl {
    return this.wristbandId;
  }
}
