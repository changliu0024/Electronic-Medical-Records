import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  email = new FormControl('', [Validators.required, Validators.email]);
  password = new FormControl('', [Validators.required]);
  hide = true;

  invalidLogin = false;
  
  constructor(private auth: AuthService) { }

  getEmailErrorMessage() {
    if(this.email.hasError('required')) {
      return 'You must enter an email.';
    }
    return this.email.hasError('email') ? 'Not a valid email.' : '';
  }

  getPasswordErrorMessage() {
    if (this.password.hasError('required')) {
      return 'You must enter a password';
    }
    return "Invalid password."
  }

  ngOnInit(): void {
    
  }

  guestLogin() {
    this.auth.login("admin@gmail.com", "111111")
    .catch((error) => {
      this.invalidLogin = true;
    })
  }

  login() {
    this.auth.login(this.email.value, this.password.value)
    .catch((error) => {
      this.invalidLogin = true;
    })
  }
}
