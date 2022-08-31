import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutUsComponent } from './pages/about-us/about-us.component';
import { PageNotFoundComponent } from './pages/page-not-found/page-not-found.component';
import { PatientDashboardComponent } from './patient-dashboard/dashboard-page/patient-dashboard.component';
import { PatientListComponent } from './pages/patient-list/patient-list.component';
import { StudentListComponent } from './pages/student-list/student-list.component';
import { CreatePatientComponent } from './pages/create-patient/create-patient.component';

// Required components for routing services to be activated
import { LoginComponent } from './pages/login/login.component';

// Import canActivate guards
import { LoginGuard } from './shared/guards/login.guard';
import { AuthGuard } from './shared/guards/auth.guard';
import { MedicationListComponent } from './medications/medications-page/medication-list.component';
import { ForgotPasswordComponent } from './pages/forgot-password/forgot-password.component';
import { AdminGuard } from './shared/guards/admin.guard';
import {
  PATH_LOGIN,
  PATH_FORGOT_PASSWORD,
  PATH_PATIENTS,
  PATH_CREATE_PATIENT,
  PATH_MEDICATIONS,
  PATH_ABOUT_US,
  PATH_PAGE_NOT_FOUND,
  PATH_STUDENTS,
} from './global';

const appRoutes: Routes = [
  { path: '', redirectTo: PATH_LOGIN, pathMatch: 'full' },
  { path: PATH_LOGIN, component: LoginComponent, canActivate: [LoginGuard] },
  { path: PATH_FORGOT_PASSWORD, component: ForgotPasswordComponent },
  { path: PATH_PATIENTS, component: PatientListComponent, canActivate: [AuthGuard] },
  { path: PATH_STUDENTS, component: StudentListComponent, canActivate: [AuthGuard] },
  { path: ':collection/:id', component: PatientDashboardComponent, canActivate: [AuthGuard] },
  { path: PATH_CREATE_PATIENT, component: CreatePatientComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: 'edit-patient/:id', component: CreatePatientComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: PATH_MEDICATIONS, component: MedicationListComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: PATH_ABOUT_US, component: AboutUsComponent },
  { path: PATH_PAGE_NOT_FOUND, component: PageNotFoundComponent },
  { path: '**', redirectTo: PATH_PAGE_NOT_FOUND },
];

@NgModule({
  imports: [RouterModule.forRoot(appRoutes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
