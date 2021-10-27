import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { getFirestore, doc, setDoc } from "firebase/firestore"; //May want to create service for storing info to firestore
import { getAuth, onAuthStateChanged } from "firebase/auth";



@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.scss']
})
export class UserProfileComponent implements OnInit {
  form: any = {
    fName: null,
    middleName: null,
    lName: null,
    calvinID: null,
    permissionLevel: null
  }

  isSuccessful = false;
  isSignUpFailed = false;
  errorMessage = '';

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  onSubmit(){
    let uid = "";
    let fName = this.form.fName;
    let middleName = this.form.middleName;
    let lName = this.form.lName;
    let calvinID = this.form.calvinID;
    let permissionLevel = "student";

    const auth = getAuth();

    onAuthStateChanged(auth, (user) => {
      if (user) {
        this.addUserProfile(user.uid, fName, lName, calvinID, permissionLevel, middleName);
        this.router.navigateByUrl('/profile');
      } else {
        console.log("user not logged in")
      }
    });
  }

  async addUserProfile(uid: string, fName: string, lName: string, calvinID: number, permissionLevel: string, mName:string) {
    // link to DB
    const db = getFirestore();

    await setDoc(doc(db, "users", uid), {
      firstName: fName,
      lastName: lName,
      userID: calvinID,
      role: permissionLevel
    });
  }

}
