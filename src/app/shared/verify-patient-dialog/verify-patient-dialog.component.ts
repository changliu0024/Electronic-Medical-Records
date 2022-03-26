import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { VerifyPatientDialogData } from 'src/app/component/mar-tab/mar-tab.component';

@Component({
  selector: 'app-verify-patient-dialog',
  templateUrl: './verify-patient-dialog.component.html',
  styleUrls: ['./verify-patient-dialog.component.scss']
})
export class VerifyPatientDialog implements OnInit {

  form = this.fb.group({
    patientId: [''],
    medId: [''],
  })

  // Variables to handle error messages
  submitted: boolean = false;
  error: string = "";

  constructor(public dialogRef: MatDialogRef<VerifyPatientDialog>,
              @Inject(MAT_DIALOG_DATA) public data: VerifyPatientDialogData,
              private fb: FormBuilder) { }

  ngOnInit(): void {
    // Set submitted to false whenever the form's value changes;
    // this gets rid of any error messages when the user starts typing
    this.form.valueChanges.subscribe(() => {
      this.submitted = false;
    })
  }

  onCancelClick(): void {
    // Pass back 'false' to MAR tab to indicate cancelling of administration
    this.dialogRef.close(false);
  }

  onSubmit(): void {
    if(this.correctPatientId && this.correctMedId) {
      // Pass back 'true' to MAR tab to indicate verification and med administration
      this.dialogRef.close(true);
    }
    else {
      this.submitted = true;
      this.error = this.getError();
    }
  }

  /**
   * getError
   * 
   * Returns various error messages to be displayed on client side.
   * The error messages are checked below in descending precedence.
   */
   getError(): string {
    if(!this.correctPatientId) {
      return "Wristband ID does not match patient!"
    }
    if(!this.correctMedId) {
      return "This is the incorrect medication to administer!"
    }
    return "Something went wrong - try again."
  }

  get patientIdFormControl(): FormControl {
    return this.form.controls.patientId as FormControl;
  }

  get medIdFormControl(): FormControl {
    return this.form.controls.medId as FormControl;
  }

  get correctPatientId(): boolean {
    return (this.patientIdFormControl.value as string).trim() === this.data.patientId;
  }

  get correctMedId(): boolean {
    return (this.medIdFormControl.value as string).trim() === this.data.medId;
  }

}