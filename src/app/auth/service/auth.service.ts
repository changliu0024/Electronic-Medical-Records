import { Injectable, NgZone } from '@angular/core';
import { GoogleAuthProvider } from '@firebase/auth';
import { AngularFireAuth } from "@angular/fire/compat/auth";
import { Router } from "@angular/router";

import { Observable, of } from 'rxjs';
import { tap, delay } from 'rxjs/operators'


@Injectable({
  providedIn: 'root'
})

// code ref: https://www.positronx.io/protect-angular-2-routes-with-canactivate-guard-for-firebase-users/

export class AuthService {

  // ------ code below from https://angular.io/guide/router-tutorial-toh#milestone-5-route-guards -------

  // TODO: modify isLoggedIn so it's dynamic with Firebase, etc.
  isLoggedIn = false;

  // store the URL so we can redirect after logging in
  redirectUrl: string | null = null;

  login(): Observable<boolean> {
    return of(true).pipe(
      delay(1000),
      tap(() => this.isLoggedIn = true)
    );
  }

  logout(): void {
    this.isLoggedIn = false;
  }

  // ------ code below from tutorial in Teams, Resources Channel -------------
  // userData: any;

  // constructor(
  //   public afAuth: AngularFireAuth,
  //   public router: Router,
  //   public ngZone: NgZone // NgZone service to remove outside scope warning
  // ) {
  //   // set logged-in user in localStorage else null
  //   this.afAuth.authState.subscribe(user => {
  //     if (user) {
  //       this.userData = user;
  //       localStorage.setItem('user', JSON.stringify(this.userData));
  //       JSON.parse(localStorage.getItem('user') || '{}');
  //     } else {
  //       localStorage.setItem('user', '');
  //       JSON.parse(localStorage.getItem('user') || '{}');
  //     }
  //   })
  // }

  // Returns true when user is looged in and email is verified
  // get isLoggedIn(): boolean {
  //   const user = JSON.parse(localStorage.getItem('user') || '{}');
  //   return (user !== null) ? true : false;
  // }

  // Sign in with Google
  // GoogleAuth() {
  //   return this.AuthLogin(new GoogleAuthProvider());
  // }

  // Auth logic to run auth providers
  // AuthLogin(provider: any) {
  //   return this.afAuth.signInWithPopup(provider)
  //     .then((result) => {
  //       this.ngZone.run(() => {
  //         this.router.navigate(['user-profile']);
  //       })
  //     }).catch((error) => {
  //       window.alert(error)
  //     })
  // }

  // Sign out
  // SignOut() {
  //   return this.afAuth.signOut().then(() => {
  //     localStorage.removeItem('user');
  //     this.router.navigate(['sign-in']);
  //   })
  // }

}
