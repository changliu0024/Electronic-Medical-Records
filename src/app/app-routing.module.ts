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
import { UserProfileComponent } from './pages/user-profile/user-profile.component';

// Import canActivate guards
import { LoginGuard } from './guard/login.guard';
import { AuthGuard } from './guard/auth.guard';
import { MedicationListComponent } from './pages/medication-list/medication-list.component';
import { ChangePasswordComponent } from './pages/change-password/change-password.component';
import { ForgotPasswordComponent } from './pages/forgot-password/forgot-password.component';
import { AdminGuard } from './guard/admin.guard';

// TODO: remove flag
// let devMode = false;

// const appRoutes: Routes = devMode ? [
//     { path: '', redirectTo: '/patients', pathMatch: 'full' },
//     { path: 'login', component: PatientListComponent},
//     { path: 'patients', component: PatientListComponent},
//     { path: 'patient/:collection/:id', component: PatientDashboardComponent},
//     { path: 'create-patient', component: CreatePatientComponent },
//     { path: 'users', component: StudentListComponent},
//     { path: 'medications', component: MedicationListComponent },
//     { path: 'user-profile', component: UserProfileComponent },
//     { path: 'about-us', component: AboutUsComponent },
//     { path: 'registration', component: UserRegistrationComponent },
//     { path: 'profile', component: UserProfileComponent },
//     { path: 'page-not-found', component: PageNotFoundComponent},
//     { path: '**', redirectTo: '/page-not-found' }
//   ];

const appRoutes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent, canActivate: [LoginGuard] },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'change-password', component: ChangePasswordComponent, canActivate: [AuthGuard] },
  { path: 'patients', component: PatientListComponent, canActivate: [AuthGuard] },
  { path: 'users', component: StudentListComponent, canActivate: [AuthGuard]},
  { path: 'patient/:collection/:id', component: PatientDashboardComponent, canActivate: [AuthGuard] },
  { path: 'create-patient', component: CreatePatientComponent, canActivate: [AdminGuard] },
  { path: 'medications', component: MedicationListComponent, canActivate: [AdminGuard]},
  { path: 'registration', component: UserRegistrationComponent},
  { path: 'profile', component: UserProfileComponent},
  { path: 'user-profile', component: UserProfileComponent, canActivate: [AuthGuard] },
  { path: 'about-us', component: AboutUsComponent },
  { path: 'page-not-found', component: PageNotFoundComponent},
  { path: '**', redirectTo: '/page-not-found' }
];

@NgModule({
  imports: [RouterModule.forRoot(appRoutes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
