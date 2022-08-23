import { Component, OnInit, ViewChild } from '@angular/core';
import { Patient } from 'src/app/types/patient.type';
import { UserService } from 'src/app/services/user.service';
import { PageComponent } from 'src/app/shared/page.component';
import { PatientService } from 'src/app/services/patient.service';
import { Table } from 'primeng/table';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { PatientListDialogComponent } from 'src/app/pages/patient-list/patient-list-dialog/patient-list-dialog.component';
import { ConfirmationDialogComponent } from 'src/app/shared/confirmation-dialog/confirmation-dialog.component';
import { COLLECTION_PATIENTS, ERROR, PATH_CREATE_PATIENT, SUCCESS } from 'src/app/global';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-patient-list',
  templateUrl: './patient-list.component.html',
  styleUrls: ['./patient-list.component.scss'],
})
export class PatientListComponent extends PageComponent implements OnInit {
  /**
   * Array of all patients held by the current user.
   */
  patients: Patient[] = [];

  // Table configuration

  /**
   * The PrimeNG table HTML element.
   */
  @ViewChild('patientTable') patientTable: Table | undefined;

  /**
   * The fields to filter the table by when using the search bar.
   */
  globalFilterFields: string[] = ['mrn', 'id', 'firstName', 'lastName'];

  // Variable used for accepting return value from modal
  selectedPatients: Patient[] = [];

  // Used for importing patients
  importErrors: string[] = [];

  showImportPatientsDialog: boolean = false;
  showDeletePatientsDialog: boolean = false;
  confirmDeletePatients: boolean = false;

  /**
   * Path local constant to direct to "Create Patient" page.
   */
  createPatientPath: string = `/${PATH_CREATE_PATIENT}`;

  constructor(
    private router: Router,
    userService: UserService,
    private patientService: PatientService,
    private toastService: ToastService
  ) {
    super(userService);

    // Get the user's patients each time the user's data changes.
    this.currentUserSub = this.userService.currentUser$.subscribe(() => {
      this.startLoading();
      this.getPatients();
    });
  }

  ngOnInit(): void {
    super.ngOnInit();
  }

  /**
   * Unsubscribes from the currentUser$ Observable.
   */
  ngOnDestroy(): void {
    super.ngOnDestroy();
    this.currentUserSub.unsubscribe();
  }

  /**
   * Get each patient in the user's patient list and add
   * resulting data to the "patients" array.
   */
  getPatients() {
    this.patients = [];
    this.startLoading();
    this.currentUser.patientIds.forEach((id) => {
      this.patientService
        .getStaticPatient(id, COLLECTION_PATIENTS)
        .then((res: Patient | null) => {
          if (res != null) {
            this.patients.push(res);
          }
        })
        .catch((err) => {
          console.error('Error in getting patient:', id, err);
          this.stopLoading();
        })
        .finally(() => {
          this.stopLoading();
        });
    });
  }

  /**
   * Route to the patient page with the clicked row's patient id.
   *
   * @param {TableEvent} id
   */
  goToPatient(id: string) {
    this.router.navigate(['/patient', 'patients', id]);
  }

  /**
   * Filters the data in the table based on the text in the search field
   * HTML input element. The data is filtered based on whether the any
   * of the fields in the globalFilterFields array contain the text.
   *
   * @param target The search field HTML input element.
   */
  applyGlobalFilter(target: EventTarget | null) {
    if (target) {
      this.patientTable?.filterGlobal((target as HTMLInputElement).value, 'contains');
    }
  }

  /**
   * @returns The number of patients assigned to the current user.
   */
  get numPatients() {
    return this.currentUser.patientIds.length;
  }

  openImportPatientsDialog() {
    this.showImportPatientsDialog = true;
  }

  /**
   * Open up the dialog to confirm deleting patients.
   */
  openDeletePatientsDialog() {
    this.showDeletePatientsDialog = true;
  }

  onCloseDeletePatientsDialog(didConfirm: boolean) {
    if (didConfirm) {
      this.deletePatients();
    }
  }

  deletePatients() {
    this.startLoading();
    this.toastService.clear();
    this.selectedPatients.forEach((patient) => {
      this.userService.deletePatientId(patient.id);

      this.patientService
        .deletePatient(patient.id)
        .catch((error) => {
          this.toastService.addOne({
            severity: ERROR,
            summary: 'Error',
            detail: `Unable to delete patient ${patient.id}!`,
          });
        })
        .then(() => {
          this.patients = this.patients.filter((p) => p.id !== patient.id);
          this.toastService.addOne({
            severity: SUCCESS,
            summary: 'Success',
            detail: `Deleted patient ${patient.id}!`,
          });
        })
        .finally(() => {
          this.stopLoading();
        });
    });
  }

  get didSelectPatients(): boolean {
    return this.selectedPatients.length > 0;
  }
}
