import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { getAuth, sendPasswordResetEmail } from "firebase/auth";

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss']
})
export class ResetPasswordComponent implements OnInit {

  email = new FormControl('', [Validators.required, Validators.email]);

  constructor() { }

  ngOnInit(): void {
  }

  onSubmit() {
    const auth = getAuth();
    sendPasswordResetEmail(auth, this.email.value)
      .then(() => {
        // Password reset email sent!
        // ..
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        // ..
      });
  }

}
