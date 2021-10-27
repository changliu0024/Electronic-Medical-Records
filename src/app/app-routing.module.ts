import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutUsComponent } from './nav-pages/about-us/about-us.component';
import { PageNotFoundComponent } from './nav-pages/page-not-found/page-not-found.component';
import { HomeComponent } from './home/home.component';

// Required components for routing services to be activated
import { LoginComponent } from './nav-pages/login/login.component';
import { UserProfileComponent } from './admin/user-profile/user-profile.component';

// Import canActivate guards
import { SecureInnerPagesGuard } from './auth/guard/secure-inner-pages.guard';
import { AuthGuard } from './auth/guard/auth.guard';

const appRoutes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  // { path: '', component: LoginComponent }
  { path: 'home', component: HomeComponent },
  { path: 'login', component: LoginComponent, canActivate: [AuthGuard] },
  // { path: 'login', component: LoginComponent, canActivate: [SecureInnerPagesGuard] },
  { path: 'user-profile', component: UserProfileComponent, canActivate: [AuthGuard] },
  { path: 'about-us', component: AboutUsComponent },
  { path: '**', component: PageNotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(appRoutes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
