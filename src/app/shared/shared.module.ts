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
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { UniqueEntryValidatorDirective } from './directives/unique-entry.directive';
import { UIModule } from '../ui/ui.module';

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
  imports: [CommonModule, FormsModule, ReactiveFormsModule, UIModule],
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
