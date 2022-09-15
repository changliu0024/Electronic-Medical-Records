import { Component, OnInit } from '@angular/core';
import { take } from 'rxjs/operators';
import { Patient } from 'src/app/shared/models/patient.model';
import { User } from 'src/app/shared/models/user.model';
import { AuthService } from 'src/app/shared/services/auth.service';
import { PatientService } from 'src/app/shared/services/patient.service';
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

  isPatientsLoading = false;

  constructor(authService: AuthService, userService: UserService, patientService: PatientService) {
    super(authService, userService, patientService);
    this.fetchStudents();
  }

  ngOnInit(): void {}

  studentSelected(event: any) {
    this.isPatientsLoading = true;
    let user = event.data as User;
    this.patientService
      .getPatientsForUser(user)
      .pipe(take(1))
      .subscribe((patients) => {
        this.patients = patients;
        this.isPatientsLoading = false;
      });
  }
}
