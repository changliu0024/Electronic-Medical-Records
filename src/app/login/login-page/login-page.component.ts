import { Component, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import {
  ERROR_INVALID_EMAIL,
  ERROR_NO_EMAIL,
  ERROR_NO_PASSWORD,
  ERROR_INVALID_PASSWORD,
  KEY_CODE_RETURN,
} from 'src/app/global';
import { PATH_PATIENTS } from 'src/app/patients/patients.global';
import { AuthService } from 'src/app/shared/services/auth.service';
import { PATH_FORGOT_PASSWORD } from '../login.global';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss'],
})
export class LoginPageComponent implements OnInit, OnDestroy {
  /**
   * Local constant to specify the path to the ForgotPassword page.
   */
  forgotPasswordPath = '/' + PATH_FORGOT_PASSWORD;

  /**
   * FormControl for email input.
   */
  email = new UntypedFormControl('', [Validators.required, Validators.email]);

  /**
   * FormControl for password input.
   */
  password = new UntypedFormControl('', [Validators.required]);

  /**
   * Keeps track of the subscription to email FormControl valueChanges property.
   */
  emailSub: Subscription;

  /**
   * Keeps track of the subscription to password FormControl valueChanges property.
   */
  passwordSub: Subscription;

  /**
   * Flag to indicate whether to display error message on screen.
   */
  invalidLogin = false;

  /**
   * Subscribe to changes on each FormControl to clear error messages
   * when typing after a failed login attempt.
   */
  constructor(private auth: AuthService, private router: Router) {
    this.emailSub = this.email.valueChanges.subscribe(() => {
      this.invalidLogin = false;
    });
    this.passwordSub = this.password.valueChanges.subscribe(() => {
      this.invalidLogin = false;
    });
  }

  ngOnInit(): void {}

  /**
   * Unsubscribes from both FormControl valueChanges.
   */
  ngOnDestroy(): void {
    this.emailSub.unsubscribe();
    this.passwordSub.unsubscribe();
  }

  /**
   * Returns appropriate error message for the email form.
   *
   * @returns Error message for the wrong email credential.
   */
  getEmailErrorMessage(): string {
    if (this.email.hasError('required')) {
      return ERROR_NO_EMAIL;
    }
    return this.email.hasError('email') ? ERROR_INVALID_EMAIL : '';
  }

  /**
   * Returns appropriate error message related to the password form.
   *
   * @returns Error message for the wrong password credential.
   */
  getPasswordErrorMessage(): string {
    if (this.password.hasError('required')) {
      return ERROR_NO_PASSWORD;
    }
    return ERROR_INVALID_PASSWORD;
  }

  /**
   * Calls the login function when the "Enter/Return" key is pressed.
   *
   * @param event Object passed by (keyup) property of input tag.
   */
  handleKeyUp(event: any) {
    if (event.keyCode == KEY_CODE_RETURN) {
      this.login();
    }
  }

  /**
   * Attempt to log in using the provided email and password.
   * If the attempt succeeds, navigate to the patient-list page.
   * If the attempt fails, set the invalidLogin flag to true to show
   * an error message.
   */
  login() {
    this.auth
      .login(this.email.value, this.password.value)
      .then(() => {
        this.router.navigateByUrl(PATH_PATIENTS);
      })
      .catch(() => {
        this.invalidLogin = true;
      });
  }
}
