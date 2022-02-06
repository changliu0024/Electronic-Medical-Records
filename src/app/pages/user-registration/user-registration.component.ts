import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';

import {
  getAuth,
} from 'firebase/auth'

@Component({
  selector: 'app-user-registration',
  templateUrl: './user-registration.component.html',
  styleUrls: ['./user-registration.component.scss']
})
export class UserRegistrationComponent implements OnInit {
  usrEmail = new FormControl('', [Validators.required, Validators.email]);
  usrPassword = new FormControl('', [Validators.required, Validators.min(6)]);
  confPassword = new FormControl('', [Validators.required, Validators.min(6)]);
  hide = true;

  constructor(private auth: AuthService) { }

  ngOnInit(): void {
  }

  getEmailErrorMessage() {
    if (this.usrEmail.hasError('required')) {
      return 'You must enter a value';
    }
    return this.usrEmail.hasError('email') ? 'Not a valid email' : '';
  }

  getPasswordErrorMessage() {
    if (this.usrPassword.hasError('required')) {
      return 'You must enter a value';
    }
    return this.usrPassword.hasError('password') ? 'Not a valid length' : '';
  }

  getPasswordConfirmErrorMessage() {
    if (this.usrPassword.hasError('required')) {
      return 'You must enter a value';
    }
    return this.usrPassword.hasError('password') ? 'Passwords does not match' : '';
  }

  register(): void {
    let usrEmail = this.usrEmail.value;
    let usrPassword = this.usrPassword.value;

    const auth = getAuth();

    // add if-else statement to check passwords
    this.emailRegister(usrEmail, usrPassword);
  }

  emailRegister(email: string, pw: string): void {
    this.auth.emailSignup(email, pw);
    // this.auth.login(email, pw);
  }

  //TODO
  /*
    Register and login a user
    Retrieve UID
    Create document with uid and push in all the necessary info:
        public uid: string,
        public firstName: string,
        public lastName: string,
        public universityID: number,
        public role: string,
        public middleName?: string
  */
}


