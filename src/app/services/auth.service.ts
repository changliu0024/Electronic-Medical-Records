import { Injectable, NgZone } from '@angular/core';
import { Router } from '@angular/router';

// New angular and firebase require compat layer to follow old tutorials
import { AngularFirestore } from '@angular/fire/compat/firestore'
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  setPersistence,
  browserSessionPersistence,
  getAdditionalUserInfo,
  UserCredential,
  browserLocalPersistence
} from 'firebase/auth'
import { UserService } from './user.service';
import { changePasswordPath, loginPath, patientsPath, usersCollectionName } from '../global';
import { ReplaySubject } from 'rxjs';


@Injectable({
  providedIn: 'root'
})

// code ref: https://www.positronx.io/protect-angular-2-routes-with-canactivate-guard-for-firebase-users/

export class AuthService {

  private _loggedIn = new ReplaySubject<boolean>(1);
  loggedIn$ = this._loggedIn.asObservable();

  constructor(private router: Router, private db: AngularFirestore, private userService: UserService) { 
    const auth = getAuth();
    onAuthStateChanged(auth, (user) => {
      if (user) {
        console.log("User is logged in.")
        this.emitLoggedIn();
      } else {
        console.log("User is not logged in.")
        this.emitLoggedOut();

      }
    });
  }

  login(email: string, password: string) {
    const auth = getAuth();

    // Don't use this??
    const result = signInWithEmailAndPassword(auth, email, password);

    // // Set firebase to remember auth until browser close
    // setPersistence(auth, browserLocalPersistence)
    //   .then(() => {
    //     return result;
    //   })

    result.then((value: UserCredential) => {
      this.emitLoggedIn();
      this.userService.setUser(value.user.uid);

      // If this is user's first sign-in, route to change-password component.
      // Otherwise, route to their patient list.
      if(auth.currentUser?.metadata.lastSignInTime) {
        this.router.navigateByUrl(patientsPath);
      }
      else {
        this.router.navigateByUrl(changePasswordPath)
      }
    })
    .catch(err => {
      console.log('Something went wrong: ', err.message);
    });

    return result;
  }

  logout(): void {
    const auth = getAuth();
    const result = signOut(auth);

    result.then(() => {
      this.emitLoggedOut();
      this.router.navigateByUrl(loginPath);
      console.log("navigate to login")
    });
  }

  emailSignup(email: string, password: string) {
    const auth = getAuth();
    const result = createUserWithEmailAndPassword(auth, email, password);

    result.then(value => {
      alert('Registration Successful');
      // See if two codes below could be separated
      this.login(email,password);
      this.router.navigateByUrl('/profile');
    })
      .catch(error => {
        alert('Something went wrong: ' + error);
      });
  }

  emitLoggedIn() {
    this._loggedIn.next(true);
  }

  emitLoggedOut() {
    this._loggedIn.next(false);
  }
}
