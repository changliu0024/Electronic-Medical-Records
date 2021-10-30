import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Observable } from 'rxjs';
import { Patient } from '../interface/patient.model';

@Injectable({
  providedIn: 'root'
})
export class PatientService {

  constructor(private db: AngularFirestore) { }

  getPatient(id: string) {
    return this.db
            .collection("patients")
            .doc(id)
            .get()
  }

  createPatient(patient: Patient) {
    //TODO: convert everything in patient to a JSON string/object
    this.db.collection('patients').add(JSON.stringify(Object.assign({}, patient)))
    .then(res => {
        console.log(res);
    })
    .catch(e => {
        console.log(e);
    })
  }

}
