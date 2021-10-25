import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { User } from '../../user'


//
import {
  getAuth,
  onAuthStateChanged
} from 'firebase/auth'

@Component({
  selector: 'app-user-registration',
  templateUrl: './user-registration.component.html',
  styleUrls: ['./user-registration.component.scss']
})
export class UserRegistrationComponent implements OnInit {
  form: any = {
    usrEmail: null,
    usrPassword: null,
  }
  isSuccessful = false;
  isSignUpFailed = false;
  errorMessage = '';

  constructor(private auth: AuthService) { }

  ngOnInit(): void {
  }

  onSubmit(): void {
    let usrEmail = this.form.usrEmail;
    let usrPassword = this.form.usrPassword;

    const auth = getAuth();

    this.emailRegister(usrEmail, usrPassword);
  }

  emailRegister(email: string, pw: string): void {
    this.auth.emailSignup(email, pw);
    this.auth.login(email, pw);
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
