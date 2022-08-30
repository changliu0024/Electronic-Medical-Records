import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { SettingsGeneralComponent } from '../pages/settings-general/settings-general.component';
import { SettingsHelpComponent } from './settings-help/settings-help.component';
import { SettingsProfileComponent } from './settings-profile/settings-profile.component';
import { PATH_CHANGE_PASSWORD, PATH_SETTINGS, PATH_SETTINGS_GENERAL, PATH_SETTINGS_HELP } from './settings.global';
import { SettingsComponent } from './settings/settings.component';
import { AuthGuard } from '../shared/guards/auth.guard';

const routes: Routes = [
  {
    path: PATH_SETTINGS,
    component: SettingsComponent,
    canActivateChild: [AuthGuard],
    children: [
      { path: '', component: SettingsProfileComponent },
      { path: PATH_SETTINGS_GENERAL, component: SettingsGeneralComponent },
      { path: PATH_SETTINGS_HELP, component: SettingsHelpComponent },
      { path: PATH_CHANGE_PASSWORD, component: ChangePasswordComponent },
    ],
  },
  {
    path: PATH_CHANGE_PASSWORD,
    component: ChangePasswordComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class SettingsRoutingModule {}
