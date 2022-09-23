import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { MedicationsPageComponent } from './medications-page/medications-page.component';
import { MedicationDialogComponent } from './med-dialog/med-dialog.component';

// PrimeNG
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TableModule } from 'primeng/table';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { DynamicDialogModule } from 'primeng/dynamicdialog';
import { SharedModule } from '../shared/shared.module';
import { RouterModule } from '@angular/router';
import { MedicationsRoutingModule } from './medications-routing.module';

@NgModule({
  declarations: [MedicationsPageComponent, MedicationDialogComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
    RouterModule,
    MedicationsRoutingModule,

    // PrimeNG
    ProgressSpinnerModule,
    TableModule,
    CheckboxModule,
    ButtonModule,
    InputTextModule,
    DropdownModule,
    DynamicDialogModule,
  ],
})
export class MedicationsModule {}
