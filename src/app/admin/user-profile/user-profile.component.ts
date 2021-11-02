import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../../interface/user.model';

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
    // TODO: Create user service that would parse user information to create more uniformed coding style
    // Refer to patient.service and dashboard.component
    
    // let usr = new User()

    let uid = "";
    let fName = this.form.fName;
    let middleName = this.form.middleName;
    let lName = this.form.lName;
    let calvinID = this.form.calvinID;
    let permissionLevel = "student";

    const auth = getAuth();

    // Retrieve user's uid to use it for creating user document
    onAuthStateChanged(auth, (user) => {
      if (user) {
        this.addUserProfile(user.uid, fName, lName, calvinID, permissionLevel, middleName);
        this.router.navigateByUrl('/home');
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
