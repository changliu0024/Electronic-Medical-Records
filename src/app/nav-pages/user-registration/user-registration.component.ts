import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { User } from '../../user'

@Component({
  selector: 'app-user-registration',
  templateUrl: './user-registration.component.html',
  styleUrls: ['./user-registration.component.scss']
})
export class UserRegistrationComponent implements OnInit {
  form: any = {
    usrEmail: null,
    usrPassword: null,
    uid: null,
    fName: null,
    middleName: null,
    lName: null,
    calvinID: null,
    permissionLevel: null
  }
  isSuccessful = false;
  isSignUpFailed = false;
  errorMessage = '';

  constructor(private auth: AuthService) { }

  ngOnInit(): void {
  }

  onSubmit(): void {
    this.emailRegister();
  }

  emailRegister(): void {
    let usrEmail = this.form.usrEmail;
    let usrPassword = this.form.usrPassword;
    let uid = "";
    let fName = "";
    let middleName = "";
    let lName = "";
    let calvinID = 0;
    let permissionLevel = "";


    this.auth.emailSignup(usrEmail, usrPassword);
    // Login to get uid
    this.auth.login(usrEmail, usrPassword);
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
