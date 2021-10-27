import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';

@Injectable({
  providedIn: 'root'
})
export class PatientService {

  constructor(private db: AngularFirestore) { }

  getPatientInfo() {
    // console.log(this.db.collection("patients").snapshotChanges())
    // return this.db.collection("patients").snapshotChanges();
    let res = []

    this.db
      .collection("patients")
      .get()
      .subscribe((ss) => {
        ss.docs.forEach((doc) => {
          res.push(doc.data());
        })
      })
  }

}
