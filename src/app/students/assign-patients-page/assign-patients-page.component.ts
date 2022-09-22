import { Component, OnInit } from '@angular/core';
import { doc, DocumentReference, QuerySnapshot } from 'firebase/firestore';
import { forkJoin, from, Observable } from 'rxjs';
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

  studentSelected(event: any) {
    const user = event.data as User;

    // Get the patients the selected student already has
    this.selectedPatients = this.patients.filter((patient: Patient) => {
      return user.patientIds.some((id) => id.split('-').pop() === patient.mrn);
    });
  }

  saveSelectedPatients() {
    this.isSaving = true;

    if (this.selectedStudent) {
      // get student's current patients and new selection
      const oldPatientIds = this.selectedStudent.patientIds;
      const newPatientIds = this.selectedPatients.map((patient: Patient) => patient.mrn);
      oldPatientIds.sort();
      newPatientIds.sort();

      // compare the two
      const toAdd = newPatientIds.filter((newId) => !oldPatientIds.some((oldId) => oldId === newId));
      const toRemove = oldPatientIds.filter((oldId) => !newPatientIds.some((newId) => newId === oldId));

      // if new selection has a new id, create patient
      if (!!toAdd.length) {
        console.log('To add:', toAdd);
      }

      // if new selection is missing an id, delete patient
      if (!!toRemove.length) {
        console.log('To remove:', toRemove);
      }
      // push new selection to student's patientIds

      this.isSaving = false;
    }
  }

  get didSelectStudent(): boolean {
    return this.selectedStudent !== undefined && this.selectedStudent !== null;
  }
}
