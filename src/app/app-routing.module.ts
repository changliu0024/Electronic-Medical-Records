import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutUsComponent } from './pages/about-us/about-us.component';
import { PageNotFoundComponent } from './pages/page-not-found/page-not-found.component';
import { PatientDashboardComponent } from './pages/patient-dashboard/patient-dashboard.component';
import { PatientListComponent } from './pages/patient-list/patient-list.component';
import { StudentListComponent } from './pages/student-list/student-list.component';
import { CreatePatientComponent } from './pages/create-patient/create-patient.component';

// Required components for routing services to be activated
import { LoginComponent } from './pages/login/login.component';

// Import canActivate guards
import { LoginGuard } from './guards/login.guard';
import { AuthGuard } from './guards/auth.guard';
import { MedicationListComponent } from './pages/medication-list/medication-list.component';
import { ChangePasswordComponent } from './pages/change-password/change-password.component';
import { ForgotPasswordComponent } from './pages/forgot-password/forgot-password.component';
import { AdminGuard } from './guards/admin.guard';
import {
  PATH_LOGIN,
  PATH_FORGOT_PASSWORD,
  PATH_CHANGE_PASSWORD,
  PATH_PATIENTS,
  PATH_CREATE_PATIENT,
  PATH_MEDICATIONS,
  PATH_SETTINGS,
  PATH_SETTINGS_GENERAL,
  PATH_SETTINGS_HELP,
  PATH_ABOUT_US,
  PATH_PAGE_NOT_FOUND,
  PATH_STUDENTS,
} from './global';
import { SettingsGeneralComponent } from './pages/settings-general/settings-general.component';
import { SettingsHelpComponent } from './pages/settings-help/settings-help.component';
import { SettingsProfileComponent } from './pages/settings-profile/settings-profile.component';
import { SettingsComponent } from './pages/settings/settings.component';

const appRoutes: Routes = [
  { path: '', redirectTo: PATH_LOGIN, pathMatch: 'full' },
  { path: PATH_LOGIN, component: LoginComponent, canActivate: [LoginGuard] },
  { path: PATH_FORGOT_PASSWORD, component: ForgotPasswordComponent },
  { path: PATH_CHANGE_PASSWORD, component: ChangePasswordComponent, canActivate: [AuthGuard] },
  { path: PATH_PATIENTS, component: PatientListComponent, canActivate: [AuthGuard] },
  { path: PATH_STUDENTS, component: StudentListComponent, canActivate: [AuthGuard] },
  { path: 'patient/:collection/:id', component: PatientDashboardComponent, canActivate: [AuthGuard] },
  { path: PATH_CREATE_PATIENT, component: CreatePatientComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: 'edit-patient/:id', component: CreatePatientComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: PATH_MEDICATIONS, component: MedicationListComponent, canActivate: [AuthGuard, AdminGuard] },
  {
    path: PATH_SETTINGS,
    component: SettingsComponent,
    canActivateChild: [AuthGuard],
    children: [
      { path: '', component: SettingsProfileComponent, pathMatch: 'full' },
      { path: PATH_SETTINGS_GENERAL, component: SettingsGeneralComponent },
      { path: PATH_SETTINGS_HELP, component: SettingsHelpComponent },
    ],
  },
  { path: PATH_ABOUT_US, component: AboutUsComponent },
  { path: PATH_PAGE_NOT_FOUND, component: PageNotFoundComponent },
  { path: '**', redirectTo: PATH_PAGE_NOT_FOUND },
];

@NgModule({
  imports: [RouterModule.forRoot(appRoutes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
