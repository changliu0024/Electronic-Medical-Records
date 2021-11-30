import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutUsComponent } from './nav-pages/about-us/about-us.component';
import { PageNotFoundComponent } from './nav-pages/page-not-found/page-not-found.component';
import { UserRegistrationComponent } from './nav-pages/user-registration/user-registration.component';
import { HomeComponent } from './nav-pages/home/home.component';
import { DashboardComponent } from './nav-pages/dashboard/dashboard.component';
import { CreatePatientComponent } from './nav-pages/create-patient/create-patient.component';


// Required components for routing services to be activated
import { LoginComponent } from './nav-pages/login/login.component';
import { UserProfileComponent } from './admin/user-profile/user-profile.component';

// Import canActivate guards
import { LoginGuard } from './auth/guard/login.guard';
import { AuthGuard } from './auth/guard/auth.guard';

// TODO: remove flag
let devMode = false;

const appRoutes: Routes = !devMode ? [
    { path: '', redirectTo: '/login', pathMatch: 'full' },
    // { path: '', component: LoginComponent }
    { path: 'login', component: LoginComponent, canActivate: [LoginGuard] },
    { path: 'home', component: HomeComponent, canActivate: [AuthGuard] },
    { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
    { path: 'create-patient', component: CreatePatientComponent },
    { path: 'registration', component: UserRegistrationComponent},
    { path: 'profile', component: UserProfileComponent},
    { path: 'user-profile', component: UserProfileComponent, canActivate: [AuthGuard] },
    { path: 'about-us', component: AboutUsComponent },
    { path: '**', component: PageNotFoundComponent }
] :
[
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  // { path: '', component: LoginComponent }
  { path: 'login', component: LoginComponent},
  { path: 'home', component: HomeComponent},
  { path: 'dashboard', component: DashboardComponent},
  { path: 'create-patient', component: CreatePatientComponent },
  { path: 'user-profile', component: UserProfileComponent},
  { path: 'about-us', component: AboutUsComponent },
  { path: 'registration', component: UserRegistrationComponent},
  { path: 'profile', component: UserProfileComponent},
  { path: '**', component: PageNotFoundComponent }
]

;

@NgModule({
  imports: [RouterModule.forRoot(appRoutes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
