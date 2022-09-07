import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PatientListComponent } from './patient-list/patient-list.component';
import { CreatePatientComponent } from './create-patient/create-patient.component';
import { PatientDashboardComponent } from './dashboard-page/dashboard-page.component';

// Import canActivate guards
import { AuthGuard } from '../shared/guards/auth.guard';
import { AdminGuard } from '../shared/guards/admin.guard';

// Import paths
import {
  PATH_PATIENTS,
  PATH_CREATE_PATIENT,
  PATH_ID_PARAM,
  PATH_ROLE_PARAM,
  PATH_EDIT_PATIENT,
  PATH_PATIENTS_LIST,
  PATH_PATIENT_DASHBOARD,
} from './patients.global';
import { PatientsComponent } from './patients/patients';

const routes: Routes = [
  {
    path: PATH_PATIENTS,
    component: PatientsComponent,
    canActivate: [AuthGuard],
    canActivateChild: [AuthGuard],
    children: [
      { path: '', redirectTo: PATH_PATIENTS_LIST, pathMatch: 'full' },
      { path: PATH_PATIENTS_LIST, component: PatientListComponent },
      { path: `${PATH_PATIENT_DASHBOARD}/:${PATH_ROLE_PARAM}/:${PATH_ID_PARAM}`, component: PatientDashboardComponent },
      { path: PATH_CREATE_PATIENT, component: CreatePatientComponent, canActivate: [AdminGuard] },
      { path: `${PATH_EDIT_PATIENT}/:${PATH_ID_PARAM}`, component: CreatePatientComponent, canActivate: [AdminGuard] },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PatientsRoutingModule {}
