import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutUsComponent } from './about-us/about-us.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { StudentListPageComponent } from './students/student-list-page/student-list-page.component';

// Required components for routing services to be activated
import { LoginPageComponent } from './login/login-page/login-page.component';

// Import canActivate guards
import { LoginGuard } from './shared/guards/login.guard';
import { AuthGuard } from './shared/guards/auth.guard';
import { MedicationsPageComponent } from './medications/medications-page/medications-page.component';
import { ForgotPasswordPageComponent } from './login/forgot-password-page/forgot-password-page.component';
import { AdminGuard } from './shared/guards/admin.guard';
import { PATH_MEDICATIONS, PATH_ABOUT_US, PATH_PAGE_NOT_FOUND, PATH_STUDENTS } from './global';
import { PATH_LOGIN, PATH_FORGOT_PASSWORD } from './login/login.global';

const appRoutes: Routes = [
  { path: '', redirectTo: PATH_LOGIN, pathMatch: 'full' },
  { path: PATH_LOGIN, component: LoginPageComponent, canActivate: [LoginGuard] },
  { path: PATH_FORGOT_PASSWORD, component: ForgotPasswordPageComponent },
  { path: PATH_STUDENTS, component: StudentListPageComponent, canActivate: [AuthGuard] },
  { path: PATH_MEDICATIONS, component: MedicationsPageComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: PATH_ABOUT_US, component: AboutUsComponent },
  { path: PATH_PAGE_NOT_FOUND, component: PageNotFoundComponent },
  { path: '**', redirectTo: PATH_PAGE_NOT_FOUND },
];

@NgModule({
  imports: [RouterModule.forRoot(appRoutes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
