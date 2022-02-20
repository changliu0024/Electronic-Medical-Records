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
  UserCredential
} from 'firebase/auth'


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
  login(email: string, password: string) {
    const auth = getAuth();
    const result = signInWithEmailAndPassword(auth, email, password)

    // Set firebase to remember auth until browser close
    setPersistence(auth, browserSessionPersistence)
      .then(() => {
        return result;
      })

      result.then((value: UserCredential) => {
        this.isLoggedIn = true;
        // Route the user to different pages depending on if this is their first sign-in
        if(auth.currentUser?.metadata.lastSignInTime) {
          this.router.navigateByUrl('/patients');
        }
        else {
          this.router.navigateByUrl('/change-password')
        }
      })
      .catch(err => {
        console.log('Something went wrong: ', err.message);
      }); 

    return result;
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
        console.log("User not logged in!")
        return null;
      }
    });
  }

  logout(): void {
    const auth = getAuth();
    const result = signOut(auth);

    result.then(() => {
      this.isLoggedIn = false;
      this.router.navigate(['/']);
    });
  }

  // login(email: string, password: string) {
  //   const auth = getAuth();
  //   const result = signInWithEmailAndPassword(auth, email, password)

  //   result.then(value => {
  //     console.log('Nice, it worked!');
  //   })
  //     .catch(err => {
  //       console.log('Something went wrong: ', err.message);
  //     });
  // }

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

  // async googleLogin() {
  //   const auth = getAuth();
  //   const provider = new GoogleAuthProvider();

  //   try {
  //     const value = await signInWithPopup(auth, provider);
  //     console.log('Success', value),
  //       this.router.navigateByUrl('/patients');
  //   } catch (error) {
  //     console.log('Something went wrong: ', error);
  //   }
  // }

  // logout() {
  //   const auth = getAuth();
  //   const result = signOut(auth)

  //   result.then(() => {
  //     this.router.navigate(['/']);
  //   });
  // }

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
