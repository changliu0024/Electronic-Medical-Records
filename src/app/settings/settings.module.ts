import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SettingsRoutingModule } from './settings-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';

// Components
import { SettingsPageComponent } from './settings-page/settings-page.component';
import { SettingsHelpComponent } from './settings-help/settings-help.component';
import { SettingsProfileComponent } from './settings-profile/settings-profile.component';
import { SettingsGeneralComponent } from './settings-general/settings-general.component';
import { ChangePasswordPageComponent } from './change-password-page/change-password-page.component';

// PrimeNG
import { PanelModule } from 'primeng/panel';
import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { CardModule } from 'primeng/card';
import { ToastModule } from 'primeng/toast';

import { AuthGuard } from '../shared/guards/auth.guard';

@NgModule({
  declarations: [
    SettingsPageComponent,
    SettingsProfileComponent,
    SettingsGeneralComponent,
    SettingsHelpComponent,
    ChangePasswordPageComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    RouterModule,
    SettingsRoutingModule,
    ReactiveFormsModule,

    // PrimeNG
    CardModule,
    PanelModule,
    ButtonModule,
    MenuModule,
    ToastModule,
  ],
  exports: [
    SettingsPageComponent,
    SettingsProfileComponent,
    SettingsGeneralComponent,
    SettingsHelpComponent,
    ChangePasswordPageComponent,
  ],
  providers: [AuthGuard],
})
export class SettingsModule {}
