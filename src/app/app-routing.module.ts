import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './nav-pages/login/login.component';
import { AboutUsComponent } from './nav-pages/about-us/about-us.component';
import { PageNotFoundComponent } from './nav-pages/page-not-found/page-not-found.component';
import { HomeComponent } from './home/home.component';
import { UserRegistrationComponent } from './nav-pages/user-registration/user-registration.component';
import { UserProfileComponent } from './user-profile/user-profile.component';

const appRoutes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'home', component: HomeComponent },
  { path: 'login', component: LoginComponent },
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
