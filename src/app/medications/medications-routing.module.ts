import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminGuard } from '../shared/guards/admin.guard';
import { AuthGuard } from '../shared/guards/auth.guard';
import { MedicationsPageComponent } from './medications-page/medications-page.component';
import { PATH_MEDICATIONS } from './medications.global';

const routes: Routes = [
  {
    path: PATH_MEDICATIONS,
    component: MedicationsPageComponent,
    canActivate: [AuthGuard, AdminGuard],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MedicationsRoutingModule {}
