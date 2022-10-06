import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PatientDashboardComponent } from '../patients/dashboard-page/dashboard-page.component';
import { AdminGuard } from '../shared/guards/admin.guard';
import { AuthGuard } from '../shared/guards/auth.guard';
import { AssignPatientsPageComponent } from './assign-patients-page/assign-patients-page.component';
import { StudentListPageComponent } from './student-list-page/student-list-page.component';
import { StudentsPageComponent } from './students-page/students-page';
import {
  PATH_ASSIGN_PATIENTS,
  PATH_ID_PARAM,
  PATH_STUDENTS,
  PATH_STUDENTS_LIST,
  PATH_VIEW_STUDENT_PATIENT,
} from './students.global';

const routes: Routes = [
  {
    path: PATH_STUDENTS,
    component: StudentsPageComponent,
    canActivate: [AuthGuard, AdminGuard],
    canActivateChild: [AuthGuard, AdminGuard],
    children: [
      { path: '', redirectTo: PATH_STUDENTS_LIST, pathMatch: 'full' },
      { path: PATH_STUDENTS_LIST, component: StudentListPageComponent },
      { path: PATH_ASSIGN_PATIENTS, component: AssignPatientsPageComponent },
      {
        path: `${PATH_VIEW_STUDENT_PATIENT}/:${PATH_ID_PARAM}`,
        component: PatientDashboardComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StudentsRoutingModule {}
