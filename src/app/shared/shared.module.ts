import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConfirmationDialogComponent } from './confirmation-dialog/confirmation-dialog.component';
import { EmrCheckboxComponent } from './emr-checkbox/emr-checkbox.component';
import { EmrCheckboxGroupComponent } from './emr-checkbox-group/emr-checkbox-group.component';
import { EmrDialogComponent } from './emr-dialog/emr-dialog.component';
import { EmrInputComponent } from './emr-input/emr-input.component';
import { EmrListComponent } from './emr-list/emr-list.component';
import { ExpansionPanelComponent } from './expansion-panel/expansion-panel.component';
import { FileUploadDialogComponent } from './file-upload-dialog/file-upload-dialog.component';
import { HtmlDialogComponent } from './html-dialog/html-dialog.component';
import { LoginDialogComponent } from './login-dialog/login-dialog.component';
import { PasswordInputComponent } from './password-input/password-input.component';
import { DialogModule } from 'primeng/dialog';
import { DynamicDialogModule } from 'primeng/dynamicdialog';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { PanelModule } from 'primeng/panel';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PasswordModule } from 'primeng/password';
import { DividerModule } from 'primeng/divider';
import { FileUploadModule } from 'primeng/fileupload';
import { AccordionModule } from 'primeng/accordion';
import { CalendarModule } from 'primeng/calendar';
import { DropdownModule } from 'primeng/dropdown';
import { UniqueEntryValidatorDirective } from './directives/unique-entry.directive';
import { AdminGuard } from './guards/admin.guard';
import { AuthGuard } from './guards/auth.guard';
import { LoginGuard } from './guards/login.guard';

@NgModule({
  declarations: [
    ConfirmationDialogComponent,
    EmrCheckboxComponent,
    EmrCheckboxGroupComponent,
    EmrDialogComponent,
    EmrInputComponent,
    EmrListComponent,
    ExpansionPanelComponent,
    FileUploadDialogComponent,
    HtmlDialogComponent,
    LoginDialogComponent,
    PasswordInputComponent,
    UniqueEntryValidatorDirective,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    AccordionModule,
    DialogModule,
    DynamicDialogModule,
    CheckboxModule,
    InputTextModule,
    InputNumberModule,
    CalendarModule,
    DropdownModule,
    PasswordModule,
    PanelModule,
    DividerModule,
    FileUploadModule,
  ],
  exports: [
    ConfirmationDialogComponent,
    EmrCheckboxComponent,
    EmrCheckboxGroupComponent,
    EmrDialogComponent,
    EmrInputComponent,
    EmrListComponent,
    ExpansionPanelComponent,
    FileUploadDialogComponent,
    HtmlDialogComponent,
    LoginDialogComponent,
    PasswordInputComponent,
    UniqueEntryValidatorDirective,
  ],
})
export class SharedModule {}
