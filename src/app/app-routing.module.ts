import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutUsComponent } from './nav-pages/about-us/about-us.component';
import { PageNotFoundComponent } from './nav-pages/page-not-found/page-not-found.component';
import { HomeComponent } from './home/home.component';
import { UserRegistrationComponent } from './nav-pages/user-registration/user-registration.component';
import { DashboardComponent } from './dashboard/dashboard.component';


// Required components for routing services to be activated
import { LoginComponent } from './nav-pages/login/login.component';
import { UserProfileComponent } from './admin/user-profile/user-profile.component';

// Import canActivate guards
import { LoginGuard } from './auth/guard/login.guard';
import { AuthGuard } from './auth/guard/auth.guard';

const appRoutes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  // { path: '', component: LoginComponent }
  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'login', component: LoginComponent, canActivate: [LoginGuard] },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'user-profile', component: UserProfileComponent, canActivate: [AuthGuard] },
  { path: 'about-us', component: AboutUsComponent },
  { path: 'registration', component: UserRegistrationComponent},
  { path: 'profile', component: UserProfileComponent},
  { path: '**', component: PageNotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(appRoutes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
