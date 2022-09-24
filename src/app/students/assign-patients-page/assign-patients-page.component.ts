import { Component, OnInit } from '@angular/core';
import { forkJoin, Observable } from 'rxjs';
import { SUCCESS } from 'src/app/global';
import { Patient } from 'src/app/shared/models/patient.model';
import { User } from 'src/app/shared/models/user.model';
import { AuthService } from 'src/app/shared/services/auth.service';
import { PatientService } from 'src/app/shared/services/patient.service';
import { ToastService } from 'src/app/shared/services/toast.service';
import { UserService } from 'src/app/shared/services/user.service';
import { StudentsPageComponent } from '../students-page/students-page';

@Component({
  selector: 'app-assign-patients-page',
  templateUrl: './assign-patients-page.component.html',
  styleUrls: ['./assign-patients-page.component.scss'],
})
export class AssignPatientsPageComponent extends StudentsPageComponent implements OnInit {
  selectedStudent?: User;

  patients: Patient[] = [];
  studentPatientIds: string[] = [];
  selectedPatients: Patient[] = [];

  isSaving: boolean = false;
  isSaveDisabled: boolean = true;

  constructor(
    authService: AuthService,
    userService: UserService,
    patientService: PatientService,
    private toastService: ToastService
  ) {
    super(authService, userService, patientService);
    this.fetchStudents();
    this.fetchPatients();
  }

  ngOnInit(): void {}

  /**
   * Fetches the current admin's patients to display in a table.
   */
  fetchPatients() {
    this.patientService.getPatientsForUser(this.currentUser).subscribe((patients) => {
      this.patients = patients;
    });
  }

  /**
   * Every time a student is selected, get the patients that the student
   * already has and make them selected in the patient table.
   *
   * @param event Object containing the User object of the row clicked
   */
  studentSelected(event: any) {
    this.isSaveDisabled = true;
    const user = event.data as User;

    this.selectedPatients = this.patients.filter((patient: Patient) => {
      return user.patientIds.some((id) => id.split('-').pop() === patient.mrn);
    });
  }

  /**
   * Every time a patient is selected/unselected, enable the save button.
   *
   * @param event Object containing the Patient object of the row clicked.
   */
  patientSelected(event: any) {
    this.isSaveDisabled = false;
  }

  /**
   * Saves the selected patient IDs to the selected student, and creates
   * new student patients if they do not already exist.
   * Currently overwrites currently existing student patients that are not assigned.
   */
  saveSelectedPatients() {
    this.isSaving = true;

    if (this.selectedStudent) {
      let toAddObservables: Observable<any>[] = [];
      let toRemoveObservables: Observable<any>[] = [];
      const studentId = this.selectedStudent.id;

      // Get student's current patients and new selection
      // Student's patient IDs are of the form [student ID]-[patient MRN]
      const oldPatientIds = this.selectedStudent.patientIds;
      const newPatientIds = this.selectedPatients.map(
        (patient: Patient) => `${studentId}-${patient.mrn}`
      );

      // Patients to add are in selectedPatients and not in oldPatientIds
      const patientsToAdd = this.selectedPatients.filter(
        (newPatient) => !oldPatientIds.some((oldId) => oldId === `${studentId}-${newPatient.id}`)
      );
      // Patients to remove are in oldPatientIds and not in selectedPatients
      const patientIdsToRemove = oldPatientIds.filter(
        (oldId) => !newPatientIds.some((newId) => newId === oldId)
      );

      // Create student patients
      if (!!patientsToAdd.length) {
        // TODO: will need to change this in order to avoid overwriting currently existing student patients that aren't assigned
        toAddObservables = patientsToAdd.map((patient) =>
          this.patientService.createStudentPatient(patient, studentId)
        );
      }

      // TODO: decide if we should delete patients, or have a "reset" button
      // Delete student patients
      // if (!!patientIdsToRemove.length) {
      //   toRemoveObservables = patientIdsToRemove.map((patientId) =>
      //     this.patientService.deletePatient(patientId, COLLECTION_STUDENT_PATIENTS)
      //   );
      // }

      forkJoin([
        ...toAddObservables,
        // ...toRemoveObservables,
        this.userService.setPatientIdsForUser(newPatientIds, studentId),
      ]).subscribe(() => {
        this.toastService.clear();
        this.toastService.addOne({
          severity: SUCCESS,
          summary: 'Success',
          detail: `Updated patients for ${this.selectedStudent?.firstNameLastName}!`,
        });
        this.isSaving = false;
        this.isSaveDisabled = true;
      });
    }
  }

  get didSelectStudent(): boolean {
    return this.selectedStudent !== undefined && this.selectedStudent !== null;
  }
}
