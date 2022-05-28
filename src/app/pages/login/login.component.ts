import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { forgotPasswordPath } from 'src/app/global';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  /**
   * Local constant to specify the path to the ForgotPassword page.
   */
  forgotPasswordPath = '/' + forgotPasswordPath;

  /**
   * FormControl for email input.
   */
  email = new FormControl('', [Validators.required, Validators.email]);

  /**
   * FormControl for password input.
   */
  password = new FormControl('', [Validators.required]);

  emailSub: Subscription;
  passwordSub: Subscription;

  /**
   * Flag to indicate whether to hide password text.
   */
  hide = true;

  /**
   * Flag to indicate whether to display error message on screen.
   */
  invalidLogin = false;
  
  /**
   * Subscribe to changes on each FormControl to clear error messages
   * when typing after a failed login attempt.
   */
  constructor(private auth: AuthService) { 
    this.emailSub = this.email.valueChanges.subscribe(() => {
      this.invalidLogin = false;
    })
    this.passwordSub = this.password.valueChanges.subscribe(() => {
      this.invalidLogin = false;
    })
  }

  ngOnInit(): void { 
  }

  ngOnDestroy(): void {
    this.emailSub.unsubscribe();
    this.passwordSub.unsubscribe();
  }

  /**
   *  returns appropriate error message for the e-mail form
   * @returns {string} error message for the wrong e-mail credential
   */
  getEmailErrorMessage() {
    if(this.email.hasError('required')) {
      return 'You must enter an email.';
    }
    return this.email.hasError('email') ? 'Not a valid email.' : '';
  }

  /**
   *  returns appropriate error message related to the password form
   * @returns {string} error message for the wrong password credential
   */
  getPasswordErrorMessage() {
    if (this.password.hasError('required')) {
      return 'You must enter a password';
    }
    return "Invalid password."
  }

  /**
   * 
   * @param event Object passed by (keyup) property of input tag
   * 
   * Calls the login function when the "Enter/Return" key is pressed.
   */
  handleKeyUp(event: any) {
    // keyCode == 13 stands for the return key
    if(event.keyCode == 13) {
      this.login();
    }
  }

  /**
   * Attempt to log in using the provided email and password.
   * If the attempt fails, set the invalidLogin flag to true to show
   * an error message.
   */
  login() {
    this.auth.login(this.email.value, this.password.value)
    .catch((error: any) => {
      this.invalidLogin = true;
    })
  }
}
