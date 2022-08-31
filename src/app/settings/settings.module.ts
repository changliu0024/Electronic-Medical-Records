import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SettingsRoutingModule } from './settings-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';

// Components
import { SettingsComponent } from './settings/settings.component';
import { SettingsHelpComponent } from './settings-help/settings-help.component';
import { SettingsProfileComponent } from './settings-profile/settings-profile.component';
import { SettingsGeneralComponent } from './settings-general/settings-general.component';
import { ChangePasswordComponent } from './change-password/change-password.component';

// PrimeNG
import { PanelModule } from 'primeng/panel';
import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { CardModule } from 'primeng/card';
import { ToastModule } from 'primeng/toast';

import { AuthGuard } from '../shared/guards/auth.guard';

@NgModule({
  declarations: [
    SettingsComponent,
    SettingsProfileComponent,
    SettingsGeneralComponent,
    SettingsHelpComponent,
    ChangePasswordComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    ReactiveFormsModule,
    SettingsRoutingModule,

    // PrimeNG
    CardModule,
    PanelModule,
    ButtonModule,
    MenuModule,
    ToastModule,
  ],
  exports: [
    RouterModule,
    SettingsComponent,
    SettingsProfileComponent,
    SettingsGeneralComponent,
    SettingsHelpComponent,
    ChangePasswordComponent,
  ],
  providers: [AuthGuard],
})
export class SettingsModule {}
