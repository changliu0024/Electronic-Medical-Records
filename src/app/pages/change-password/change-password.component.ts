import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { getAuth, updatePassword } from 'firebase/auth';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss']
})
export class ChangePasswordComponent implements OnInit {

  // Form controls for password form
  password = new FormControl('', [Validators.required, Validators.minLength(6), Validators.maxLength(32)]);
  retypedPassword = new FormControl('', [Validators.required]);

  // Booleans for error messages
  firstAttempt = true;      // true if the user is on their first attempt for changing passwords
  passwordsMatch = false;   // true if the two password control values match

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  onSubmit() {
    this.passwordsMatch = this.password.value === this.retypedPassword.value;

    if(this.passwordsMatch && this.password.valid) {
      // Get current user information
      const auth = getAuth();
      const user = auth.currentUser;

      if(user) {
        // Update user's password with new password information
        updatePassword(user, this.password.value).then(() => {
          // Update successful
          this.router.navigateByUrl('/patients');
        }).catch((error) => {
          console.error("Error in changing password:", error);
        });
      }
    }
    else {
      this.firstAttempt = false;
    }
  }

}
