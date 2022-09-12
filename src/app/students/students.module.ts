import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StudentsRoutingModule } from './students-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';

// Components
import { StudentsHomePageComponent } from './students-home-page/students-home-page';
import { AssignPatientsPageComponent } from './assign-patients-page/assign-patients-page.component';
import { StudentListPageComponent } from './student-list-page/student-list-page.component';
import { StudentDialogComponent } from './student-dialog/student-dialog.component';

// PrimeNG
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';

@NgModule({
  declarations: [
    StudentsHomePageComponent,
    StudentListPageComponent,
    StudentDialogComponent,
    AssignPatientsPageComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    RouterModule,
    StudentsRoutingModule,
    ReactiveFormsModule,

    // PrimeNG
    TableModule,
    InputTextModule,
    ButtonModule,
    ToastModule,
  ],
  providers: [],
})
export class StudentsModule {}
