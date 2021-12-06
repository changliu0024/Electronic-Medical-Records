import { Injectable } from '@angular/core';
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
  onAuthStateChanged
} from 'firebase/auth'
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private router: Router) { }

  login(email: string, password: string) {
    const auth = getAuth();
    const result = signInWithEmailAndPassword(auth, email, password)

    result.then(value => {
      console.log('Nice, it worked!');
    })
      .catch(err => {
        console.log('Something went wrong: ', err.message);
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

  async googleLogin() {
    const auth = getAuth();
    const provider = new GoogleAuthProvider();

    try {
      const value = await signInWithPopup(auth, provider);
      console.log('Success', value),
        this.router.navigateByUrl('/patients');
    } catch (error) {
      console.log('Something went wrong: ', error);
    }
  }

  logout() {
    const auth = getAuth();
    const result = signOut(auth)

    result.then(() => {
      this.router.navigate(['/']);
    });
  }
}
