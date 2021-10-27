import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

<<<<<<< HEAD
=======
// New angular and firebase require compat layer to follow old tutorials
import { AngularFirestore } from '@angular/fire/compat/firestore'
>>>>>>> a35de13e21faa3beca1664513f15be22bb26328f
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
<<<<<<< HEAD
  signOut,
  onAuthStateChanged
=======
  signOut
>>>>>>> a35de13e21faa3beca1664513f15be22bb26328f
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
      this.router.navigateByUrl('/profile');
    })
      .catch(err => {
        console.log('Something went wrong: ', err.message);
      });
  }

  emailSignup(email: string, password: string) {
    const auth = getAuth();
    const result = createUserWithEmailAndPassword(auth, email, password)

    result.then(value => {
      console.log('Sucess', value);
<<<<<<< HEAD
      // this.router.navigateByUrl('/home');
=======
      this.router.navigateByUrl('/home');
>>>>>>> a35de13e21faa3beca1664513f15be22bb26328f
    })
      .catch(error => {
        console.log('Something went wrong: ', error);
      });
  }

  async googleLogin() {
    const auth = getAuth();
    const provider = new GoogleAuthProvider();

    try {
      const value = await signInWithPopup(auth, provider);
      console.log('Sucess', value),
        this.router.navigateByUrl('/home');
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
