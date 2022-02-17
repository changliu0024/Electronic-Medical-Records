import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Patient } from '../interface/patient.model';

@Injectable({
  providedIn: 'root'
})
export class PatientService {

  constructor(private db: AngularFirestore) { }

  // Read full patient information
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

    // Use "set" method, since we separate the ID from the data; ID
    // is used as the document ID
    this.db.collection('patients')
      .doc(patient.id)
      .set(obj)
      .catch(e => {
          console.log(e);
    });
  }

  // Update
  async setPatient(id: string, data: any) {
    try {
      const res = await this.db
        .collection("patients")
        .doc(id)
        .update(data);
    } catch (e) {
      console.log(e);
    }
  }

  createStudentPatient(patient: Patient) {
    // Convert Patient object to a JSON object
    let obj = JSON.parse(JSON.stringify(Object.assign({}, patient)))

    this.db.collection('studentPatients').add(obj)
    .then(res => {
        console.log(res);
    })
    .catch(e => {
        console.log(e);
    })
  }

  async setStudentPatient(id: string, data: any) {
    try {
      const res = await this.db
        .collection("studentPatients")
        .doc(id)
        .update(data);
    } catch (e) {
      console.log(e);
    }
  }
}
