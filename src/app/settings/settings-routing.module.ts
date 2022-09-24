import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ChangePasswordPageComponent } from './change-password-page/change-password-page.component';
import { SettingsGeneralComponent } from './settings-general/settings-general.component';
import { SettingsHelpComponent } from './settings-help/settings-help.component';
import { SettingsProfileComponent } from './settings-profile/settings-profile.component';
import {
  PATH_CHANGE_PASSWORD,
  PATH_SETTINGS,
  PATH_SETTINGS_GENERAL,
  PATH_SETTINGS_HELP,
} from './settings.global';
import { SettingsPageComponent } from './settings-page/settings-page.component';
import { AuthGuard } from '../shared/guards/auth.guard';

const routes: Routes = [
  {
    path: PATH_SETTINGS,
    component: SettingsPageComponent,
    canActivateChild: [AuthGuard],
    children: [
      { path: '', component: SettingsProfileComponent },
      { path: PATH_SETTINGS_GENERAL, component: SettingsGeneralComponent },
      { path: PATH_SETTINGS_HELP, component: SettingsHelpComponent },
      { path: PATH_CHANGE_PASSWORD, component: ChangePasswordPageComponent },
    ],
  },
  {
    path: PATH_CHANGE_PASSWORD,
    component: ChangePasswordPageComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SettingsRoutingModule {}
