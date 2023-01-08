import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StudentsRoutingModule } from './students-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';
import { PatientsModule } from '../patients/patients.module';
import { UIModule } from '../ui/ui.module';

// Components
import { StudentsPageComponent } from './students-page/students-page';
import { AssignPatientsPageComponent } from './assign-patients-page/assign-patients-page.component';
import { StudentListPageComponent } from './student-list-page/student-list-page.component';
import { StudentDialogComponent } from './student-dialog/student-dialog.component';

@NgModule({
  declarations: [
    StudentsPageComponent,
    StudentListPageComponent,
    StudentDialogComponent,
    AssignPatientsPageComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    PatientsModule,
    RouterModule,
    StudentsRoutingModule,
    ReactiveFormsModule,
    UIModule,
  ],
  providers: [],
})
export class StudentsModule {}
