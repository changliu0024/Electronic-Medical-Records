import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { MedicationsPageComponent } from './medications-page/medications-page.component';
import { MedicationDialogComponent } from './med-dialog/med-dialog.component';

// PrimeNG
import { SharedModule } from '../shared/shared.module';
import { RouterModule } from '@angular/router';
import { MedicationsRoutingModule } from './medications-routing.module';
import { UIModule } from '../ui/ui.module';

@NgModule({
  declarations: [MedicationsPageComponent, MedicationDialogComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
    RouterModule,
    MedicationsRoutingModule,
    UIModule,
  ],
})
export class MedicationsModule {}
