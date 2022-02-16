import { Injectable, NgZone } from '@angular/core';
import { Router } from '@angular/router';

// New angular and firebase require compat layer to follow old tutorials
import { AngularFirestore } from '@angular/fire/compat/firestore'
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  setPersistence,
  browserSessionPersistence
} from 'firebase/auth'

import { Observable, of } from 'rxjs';
import { tap, delay } from 'rxjs/operators'


@Injectable({
  providedIn: 'root'
})

// code ref: https://www.positronx.io/protect-angular-2-routes-with-canactivate-guard-for-firebase-users/

export class AuthService {

  // ------ modified code below from https://angular.io/guide/router-tutorial-toh#milestone-5-route-guards -------
  isLoggedIn = false;

  // store the URL so we can redirect after logging in
  redirectUrl: string | null = null;

  constructor(private router: Router,
              private db: AngularFirestore
              ) { }

  // TODO: modify login() so it's dynamic with Firebase, etc.
  login(email:any, password:any): void {
    const auth = getAuth();
    const result = signInWithEmailAndPassword(auth, email, password)

  // Set firebase to remember auth until browser close
  setPersistence(auth, browserSessionPersistence)
    .then(() => {
      return signInWithEmailAndPassword(auth, email, password);
    })

    result.then(value => {
      console.log('User logged in successfully.');
      this.isLoggedIn = true;
      this.router.navigateByUrl('/patients');
    })
      .catch(err => {
        console.log('Something went wrong: ', err.message);
      }); 
  }

  getUser(): any {
    const auth = getAuth();

    // Retrieve user's uid to use it for creating user document
    onAuthStateChanged(auth, (user) => {
      if (user) {
        return this.db
        .collection("users")
        .doc(user.uid)
        .get();
      } else {
        console.log("user not logged in")
        return null;
      }
    });
  }


  guestLogin(): void {
    this.isLoggedIn = true;
  }

  logout(): void {
    const auth = getAuth();
    const result = signOut(auth);

    result.then(() => {
      this.isLoggedIn = false;
      this.router.navigate(['/']);
    });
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
