import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormControl, Validators } from '@angular/forms';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { uniqueEntryValidator } from 'src/app/shared/directives/unique-entry.directive';
import { ActionName } from 'src/app/shared/models/table-action.enum';
import { User } from 'src/app/shared/models/user.model';

@Component({
  selector: 'app-student-dialog',
  templateUrl: './student-dialog.component.html',
  styleUrls: ['./student-dialog.component.scss'],
})
export class StudentDialogComponent implements OnInit {
  /**
   * The student object being examined in the dialog.
   */
  student: User = new User();

  constructor(public ref: DynamicDialogRef, public config: DynamicDialogConfig) {
    this.student = config.data;
  }

  ngOnInit(): void {}
}
