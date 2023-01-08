import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LoginRoutingModule } from './login-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';

// Components
import { LoginPageComponent } from './login-page/login-page.component';
import { ForgotPasswordPageComponent } from './forgot-password-page/forgot-password-page.component';

import { UIModule } from '../ui/ui.module';

@NgModule({
  declarations: [LoginPageComponent, ForgotPasswordPageComponent],
  imports: [
    CommonModule,
    SharedModule,
    RouterModule,
    LoginRoutingModule,
    ReactiveFormsModule,
    UIModule,
  ],
  providers: [],
})
export class LoginModule {}
