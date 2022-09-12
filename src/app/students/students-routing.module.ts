import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminGuard } from '../shared/guards/admin.guard';
import { AuthGuard } from '../shared/guards/auth.guard';
import { AssignPatientsPageComponent } from './assign-patients-page/assign-patients-page.component';
import { StudentListPageComponent } from './student-list-page/student-list-page.component';
import { StudentsHomePageComponent } from './students-home-page/students-home-page';
import { PATH_ASSIGN_PATIENTS, PATH_STUDENTS, PATH_STUDENTS_LIST } from './students.global';

const routes: Routes = [
  {
    path: PATH_STUDENTS,
    component: StudentsHomePageComponent,
    canActivate: [AuthGuard, AdminGuard],
    canActivateChild: [AuthGuard, AdminGuard],
    children: [
      { path: '', redirectTo: PATH_STUDENTS_LIST, pathMatch: 'full' },
      { path: PATH_STUDENTS_LIST, component: StudentListPageComponent },
      { path: PATH_ASSIGN_PATIENTS, component: AssignPatientsPageComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StudentsRoutingModule {}
