import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { MedicationListComponent } from './medications-page/medication-list.component';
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

@NgModule({
  declarations: [MedicationListComponent, MedicationDialogComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule,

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
