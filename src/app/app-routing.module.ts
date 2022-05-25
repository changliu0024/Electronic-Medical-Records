import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutUsComponent } from './pages/about-us/about-us.component';
import { PageNotFoundComponent } from './pages/page-not-found/page-not-found.component';
import { UserRegistrationComponent } from './pages/user-registration/user-registration.component';
import { PatientDashboardComponent } from './pages/patient-dashboard/patient-dashboard.component';
import { PatientListComponent } from './pages/patient-list/patient-list.component';
import { StudentListComponent } from './pages/student-list/student-list.component';
import { CreatePatientComponent } from './pages/create-patient/create-patient.component';


// Required components for routing services to be activated
import { LoginComponent } from './pages/login/login.component';

// Import canActivate guards
import { LoginGuard } from './guard/login.guard';
import { AuthGuard } from './guard/auth.guard';
import { MedicationListComponent } from './pages/medication-list/medication-list.component';
import { ChangePasswordComponent } from './pages/change-password/change-password.component';
import { ForgotPasswordComponent } from './pages/forgot-password/forgot-password.component';
import { AdminGuard } from './guard/admin.guard';
import { loginPath, forgotPasswordPath, changePasswordPath, patientsPath, usersPath, createPatientPath, medicationsPath, registrationPath, settingsPath, settingsGeneralPath, settingsHelpPath, aboutUsPath, pageNotFoundPath } from './global';
import { SettingsGeneralComponent } from './pages/settings-general/settings-general.component';
import { SettingsHelpComponent } from './pages/settings-help/settings-help.component';
import { SettingsProfileComponent } from './pages/settings-profile/settings-profile.component';
import { SettingsComponent } from './pages/settings/settings.component';

const appRoutes: Routes = [
{ path: '', redirectTo: loginPath, pathMatch: 'full' },
{ path: loginPath, component: LoginComponent, canActivate: [LoginGuard] },
{ path: forgotPasswordPath, component: ForgotPasswordComponent },
{ path: changePasswordPath, component: ChangePasswordComponent, canActivate: [AuthGuard] },
{ path: patientsPath, component: PatientListComponent, canActivate: [AuthGuard] },
{ path: usersPath, component: StudentListComponent, canActivate: [AuthGuard]},
{ path: 'patient/:collection/:id', component: PatientDashboardComponent, canActivate: [AuthGuard] },
{ path: createPatientPath, component: CreatePatientComponent, canActivate: [AdminGuard] },
{ path: medicationsPath, component: MedicationListComponent, canActivate: [AdminGuard]},
{ path: registrationPath, component: UserRegistrationComponent},
{ path: settingsPath, component: SettingsComponent, canActivateChild: [AuthGuard], children: [
  { path: '', component: SettingsProfileComponent, pathMatch: 'full' },
  { path: settingsGeneralPath, component: SettingsGeneralComponent },
  { path: settingsHelpPath, component: SettingsHelpComponent },
]},
{ path: aboutUsPath, component: AboutUsComponent },
{ path: pageNotFoundPath, component: PageNotFoundComponent},
{ path: '**', redirectTo: pageNotFoundPath }
];


@NgModule({
  imports: [RouterModule.forRoot(appRoutes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
