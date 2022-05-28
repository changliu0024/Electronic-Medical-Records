import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { EmailAuthProvider, getAuth, reauthenticateWithCredential } from 'firebase/auth';
import { Subscription } from 'rxjs';
import { returnKeyCode } from 'src/app/global';

@Component({
  selector: 'app-login-dialog',
  templateUrl: './login-dialog.component.html',
  styleUrls: ['./login-dialog.component.scss']
})
export class LoginDialogComponent implements OnInit {

  label: string = 'Enter your current password';
  password: FormControl = new FormControl('', [Validators.required]);
  passwordSub: Subscription;
  error: string = '';

  constructor(public dialogRef: MatDialogRef<LoginDialogComponent>) { 
    this.passwordSub = this.password.valueChanges.subscribe(() => {
      this.error = '';
    })
  }

  ngOnInit(): void {
  }

  /**
   * Calls the onVerify function when the "Enter/Return" key is pressed.
   * 
   * @param event Object passed by (keyup) property of input tag.
   */
   handleKeyUp(event: any) {
    if(event.keyCode == returnKeyCode) {
      this.onVerify();
    }
  }

  /**
   * 
   */
  onVerify(): void {
    const auth = getAuth();
    const user = auth.currentUser;
    const email = user?.email;

    if(user && email) {
      const credential = EmailAuthProvider.credential(email, this.password.value)
      reauthenticateWithCredential(user, credential).then(() => {
        this.dialogRef.close(true)
      }).catch(() => {
        this.error = 'This password is incorrect.';
      })
    }
    else {
      this.error = 'You are not currently signed in. Please log out and log back in to try again.';
    }
  }

  /**
   * Send a false value back to the caller, indicating that the user
   * cancelled.
   */
  onCancel(): void {
    this.dialogRef.close(false);
  }

  get hasError(): boolean {
    return this.error != null && this.error != '';
  }

}
