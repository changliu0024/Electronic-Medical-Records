import { Component, Inject, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormControl } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import { HOUR24_DATE_CONFIG } from 'src/app/global';
import { MAROrder } from 'src/app/types/order.type';

export interface AdministerMedDialogData {
  patientName: string;
  patientId: string;
  med: MAROrder; 
}

@Component({
  selector: 'app-administer-med-dialog',
  templateUrl: './administer-med-dialog.component.html',
  styleUrls: ['./administer-med-dialog.component.scss']
})
export class AdministerMedDialogComponent implements OnInit {

  // Variables to store data
  patientName: string = "";
  patientId: string = "";
  med!: MAROrder;

  form = this.fb.group({
    medId: [''],
  })

  formSub: Subscription;

  // Variables to handle error messages
  submitted: boolean = false;
  error: string = "";

  constructor(public dialogRef: MatDialogRef<AdministerMedDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: AdministerMedDialogData,
    private fb: UntypedFormBuilder) { 

    // Set submitted to false whenever the form's value changes;
    // this gets rid of any error messages when the user starts typing
    this.formSub = this.form.valueChanges.subscribe(() => {
      this.submitted = false;
    })

    this.patientName = data.patientName;
    this.patientId = data.patientId;
    this.med = data.med;
  }

  ngOnInit(): void { }

  /**
   * Closes the dialog and sends medication data to the parent component.
   */
  onCloseClick(): void {
    // Pass the med back in case the user partially administered the medication
    this.dialogRef.close(this.med);
  }

  /**
   * Submit the form and checks to see correct medication is administered
   */
  onSubmit(): void {
    if(this.correctMedId) {
      this.med.quantityGiven += 1;
      this.form.reset();
    }
    else {
      this.submitted = true;
      this.error = this.getError();
    }
  }

  /**
   * Returns various error messages to be displayed on client side.
   * The error messages are checked below in descending precedence.
   */
   getError(): string {
    if(!this.correctMedId) {
      return "This is the incorrect medication to administer!"
    }
    return "Something went wrong - try again."
  }

  get medIdFormControl(): UntypedFormControl {
    return this.form.controls.medId as UntypedFormControl;
  }

  get correctMedId(): boolean {
    let val = this.medIdFormControl.value as string;
    return val != null && val.trim() === this.data.med.medId;
  }

  /**
   * Returns whether the administered quantity is greater than the 
   * provider order quantity.
   */
  get isOverdosed(): boolean {
    return this.med.quantityGiven > this.med.quantity
  }

}