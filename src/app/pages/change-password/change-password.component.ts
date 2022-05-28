import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AuthCredential, getAuth, reauthenticateWithCredential, updatePassword } from 'firebase/auth';
import { Subscription } from 'rxjs';
import { passwordInvalidLengthError, passwordLengthHint, passwordMatchError, passwordMiscError, patientsPath, returnKeyCode, settingsProfilePath } from 'src/app/global';
import { LoginDialogComponent } from 'src/app/shared/login-dialog/login-dialog.component';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss']
})
export class ChangePasswordComponent implements OnInit {

  /**
   * Local constant to store the value of global variable 'passwordLengthHint'.
   */
  passwordLengthHint = passwordLengthHint;

  /**
   * 
   */
  // credential?: AuthCredential;

  /**
   * Form that contains the controls for the password inputs.
   */
  passwordForm = this.fb.group({
    password: [''],
    retypedPassword: ['']
  })

  /**
   * Flag to determine whether to hide the first password input's text.
   */
  hidePassword = true;

  /**
   * Flag to determine whether to hide the second password input's text.
   */
  hideRetypedPassword = true;

  /**
   * Subscription to the form to track any changes made to the form's controls.
   */
  passwordSub: Subscription;

  /**
   * Subscription to the dialog afterClosed Observable.
   */
  dialogSub?: Subscription;

  /**
   * Error message to display on the page.
   */
  error: string = '';

  /**
   * Subscribes to the form to set error to blank whenever the form's value changes;
   * this gets rid of any error messages when the user starts typing.
   * 
   * @param fb FormBuilder class.
   * @param router Router to use when routing user after password has been changed.
   */
  constructor(private fb: FormBuilder, private router: Router, public dialog: MatDialog) { 
    this.passwordSub = this.passwordForm.valueChanges.subscribe(() => {
      this.error = '';
    })
  }

  /**
   * Subscribes to the dialog close action. If the dialog has returned false,
   * the router navigates back to the 'settings' page.
   */
  ngOnInit(): void { 
    this.dialogSub = this.dialog.open(LoginDialogComponent).afterClosed()
      .subscribe((authenticated: boolean) => {
        if(!authenticated) {
          this.router.navigateByUrl(settingsProfilePath);
        }
      })
  }

  /**
   * Unsubscribe from all active subscriptions.
   */
  ngOnDestroy(): void {
    this.passwordSub.unsubscribe();
    this.dialogSub?.unsubscribe();
  }

  /**
   * Calls the onSubmit function when the "Enter/Return" key is pressed.
   * 
   * @param event Object passed by (keyup) property of input tag.
   */
   handleKeyUp(event: any) {
    if(event.keyCode == returnKeyCode) {
      this.onSubmit();
    }
  }

  /**
   * Handler for when password form is submitted. Checks for and displays any error
   * messages. If no errors, updates the currently signed-in user's password and
   * navigates back to the patient-list page.
   */
  onSubmit() {
    // If password is valid, update it with new value
    if(this.passwordsMatch && this.isValidLength) {
      // Get current user information
      const auth = getAuth();
      const user = auth.currentUser;

      if(user) {
        updatePassword(user, this.password.value).then(() => {
          // Update successful
          this.router.navigateByUrl(patientsPath);
        }).catch((error) => {
          this.error = error.message;
        });
      }
    }
    // If password is not valid, display any error messages
    else {
      this.error = this.getError();
    }
  }

  /**
   * Returns various error messages to be displayed on client side.
   * The error messages are checked below in descending precedence.
   */
  getError(): string {
    if(!this.isValidLength) {
      return passwordInvalidLengthError;
    }
    if(!this.passwordsMatch) {
      return passwordMatchError;
    }
    return passwordMiscError;
  }

  get password(): FormControl {
    return this.passwordForm.controls.password as FormControl;
  }

  get retypedPassword(): FormControl {
    return this.passwordForm.controls.retypedPassword as FormControl;
  }
  
  get passwordsMatch() {
    return this.password.value === this.retypedPassword.value;
  }

  get isValidLength() {
    let pwdLength = (this.password.value as String).length;
    return pwdLength >= 6 && pwdLength <= 32;
  }

  /**
   * Determines whether to show error message.
   */
  get hasError(): boolean {
    return this.error != null && this.error != '';
  }

}

