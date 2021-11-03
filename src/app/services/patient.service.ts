import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Patient } from '../interface/patient.model';

@Injectable({
  providedIn: 'root'
})
export class PatientService {

  constructor(private db: AngularFirestore) { }

  // Read
  getPatient(id: string) {
    return this.db
            .collection("patients")
            .doc(id)
            .get()
  }

  // Create
  createPatient(patient: Patient) {
    // Convert Patient object to a JSON object
    let obj = JSON.parse(JSON.stringify(Object.assign({}, patient)))

    this.db.collection('patients').add(obj)
    .then(res => {
        console.log(res);
    })
    .catch(e => {
        console.log(e);
    })
  }

  // Update
  async setPatient(id: string, data: any) {
    try {
      const res = await this.db
        .collection("patients")
        .doc(id)
        .update(data);
      window.confirm("Patient saved!");
    } catch (e) {
      console.log(e);
    }
  }
}
