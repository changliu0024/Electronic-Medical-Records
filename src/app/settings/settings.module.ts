import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SettingsComponent } from './settings/settings.component';
import { SettingsHelpComponent } from './settings-help/settings-help.component';
import { SettingsProfileComponent } from './settings-profile/settings-profile.component';
import { SettingsGeneralComponent } from '../pages/settings-general/settings-general.component';
import { PanelModule } from 'primeng/panel';
import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { RouterModule } from '@angular/router';
import { SettingsRoutingModule } from './settings-routing.module';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';
import { CardModule } from 'primeng/card';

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
    ReactiveFormsModule,
    SharedModule,
    SettingsRoutingModule,
    CardModule,
    PanelModule,
    ButtonModule,
    MenuModule,
  ],
  exports: [
    RouterModule,
    SettingsComponent,
    SettingsProfileComponent,
    SettingsGeneralComponent,
    SettingsHelpComponent,
    ChangePasswordComponent,
  ],
})
export class SettingsModule {}
