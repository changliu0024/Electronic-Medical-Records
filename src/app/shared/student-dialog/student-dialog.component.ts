import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { updateStudentInfoActionName } from 'src/app/global';
import { ActionName, TableEvent } from 'src/app/types/table-action.enum';
import { User } from 'src/app/types/user.type';

@Component({
  selector: 'app-student-dialog',
  templateUrl: './student-dialog.component.html',
  styleUrls: ['./student-dialog.component.scss']
})
export class StudentDialogComponent implements OnInit {

  /**
   * Form group for the dialog's form for student info.
   */
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
  });

  /**
   * Determines what text to display on the dialog.
   * Options: "Add", "Edit", "Remove"
   */
  type: string = "";

  /**
   * Title to display at the top of the dialog box.
   */
  title: string = "";

  /**
   * The text label of the form's submit button.
   */
  btnLabel: string = "";

  /**
   * The student object being examined in the dialog.
   */
  student?: User;

  constructor(
    public dialogRef: MatDialogRef<StudentDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: TableEvent,
    private fb: FormBuilder) { 

      // Get the User object passed into the dialog
      let obj = data.data as User;
      Object.assign(this.student, obj);

      switch(data.action.name) {
        // Create
        case updateStudentInfoActionName: {
          this.type = ActionName.Add;
          this.title = "New Medication";
          this.btnLabel = "Add";
          this.ids = obj.ids;
          this.addRoute();    // Add a route to routes FormArray
          break;
        }
        // Edit
        case updateStudentInfoActionName: {
          this.type = ActionName.Edit;
          this.title = "Edit Student Information";
          this.btnLabel = "Update";
          this.form.get("id")?.setValue(this.med.id);
          this.form.get("name")?.setValue(this.med.name);
  
          // Set route controls
          this.med.getRoutes().forEach((route) => {
            this.addRoute(route);
          })
  
          break;
        }
        // Delete
        case ActionName.Delete: {
          this.type = ActionName.Delete;
          this.title = "Delete Medication";
          this.btnLabel = "Delete";
          break;
        }
        default: {
          this.title = "Error";
        }
    }

  ngOnInit(): void {
  }

}
