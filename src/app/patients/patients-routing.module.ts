import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PatientListPageComponent } from './patient-list-page/patient-list-page.component';
import { CreatePatientPageComponent } from './create-patient-page/create-patient-page.component';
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
import { PatientsHomePageComponent } from './patients-home-page/patients-home-page';

const routes: Routes = [
  {
    path: PATH_PATIENTS,
    component: PatientsHomePageComponent,
    canActivate: [AuthGuard],
    canActivateChild: [AuthGuard],
    children: [
      { path: '', redirectTo: PATH_PATIENTS_LIST, pathMatch: 'full' },
      { path: PATH_PATIENTS_LIST, component: PatientListPageComponent },
      {
        path: `${PATH_PATIENT_DASHBOARD}/:${PATH_ROLE_PARAM}/:${PATH_ID_PARAM}`,
        component: PatientDashboardComponent,
      },
      {
        path: PATH_CREATE_PATIENT,
        component: CreatePatientPageComponent,
        canActivate: [AdminGuard],
      },
      {
        path: `${PATH_EDIT_PATIENT}/:${PATH_ID_PARAM}`,
        component: CreatePatientPageComponent,
        canActivate: [AdminGuard],
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PatientsRoutingModule {}
