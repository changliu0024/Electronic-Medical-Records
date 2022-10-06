import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { Patient } from 'src/app/shared/models/patient.model';
import { User } from 'src/app/shared/models/user.model';
import { PatientService } from 'src/app/shared/services/patient.service';
import { PATH_STUDENTS, PATH_VIEW_STUDENT_PATIENT } from '../students.global';

@Component({
  selector: 'app-student-dialog',
  templateUrl: './student-dialog.component.html',
  styleUrls: ['./student-dialog.component.scss'],
})
export class StudentDialogComponent implements OnInit {
  isLoading = false;

  /**
   * The student object being examined in the dialog.
   */
  student: User = new User();

  patients: Patient[] = [];

  constructor(
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig,
    private patientService: PatientService,
    private router: Router
  ) {
    this.isLoading = true;
    this.student = config.data;
    this.patientService.getPatientsForUser(this.student).subscribe((patients: Patient[]) => {
      this.patients = patients;
      this.isLoading = false;
    });
  }

  ngOnInit(): void {}

  navigateToPatient(id: string) {
    this.ref.close();
    this.router.navigate([PATH_STUDENTS, PATH_VIEW_STUDENT_PATIENT, id]);
  }
}
