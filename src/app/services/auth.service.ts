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

        this.userService.setUser(user.uid);
        this.emitLoggedIn();

        // If this is user's first sign-in, route to change-password component.
        // Otherwise, route to their patient list.
        if(auth.currentUser?.metadata.lastSignInTime) {
          this.router.navigateByUrl(patientsPath);
        }
        else {
          this.router.navigateByUrl(changePasswordPath)
        }
      } else {
        console.log("User is not logged in.")
        this.userService.unsetUser();
        this.emitLoggedOut();
        this.router.navigateByUrl(loginPath);
        console.log("navigate to login")
      }
    });
  }

  /**
   * 
   * @param email The email used to verify the user in Firebase Authentication.
   * @param password The password used to verify the user in Firebase Authentication.
   * @returns A UserCredential Promise.
   */
  async login(email: string, password: string): Promise<void | UserCredential> {
    const auth = getAuth();

    return signInWithEmailAndPassword(auth, email, password)
      .catch(err => {
        console.log('Error when trying to log in:', err.message);
      });
  }

  logout(): Promise<void> {
    const auth = getAuth();
    return signOut(auth);
  }

  emitLoggedIn() {
    this._loggedIn.next(true);
  }

  emitLoggedOut() {
    this._loggedIn.next(false);
  }
}
