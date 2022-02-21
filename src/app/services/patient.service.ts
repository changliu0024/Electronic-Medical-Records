import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Patient } from '../interface/patient.model';
import { getFirestore, collection, query, where, getDocs, doc, updateDoc } from '@angular/fire/firestore'

@Injectable({
  providedIn: 'root'
})
export class PatientService {

  constructor(private db: AngularFirestore) { }

  // Read full patient information
  getPatient(id: string, col: string) {
    // col for specific collections (patients || studentPatients)
    return this.db
            .collection(col)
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
    } catch (e) {
      console.log(e);
    }
  }

  // Find studentPatient specific for a student
  async getStudentPatientbyId(id: string) {
    const db = getFirestore();

    // query(collectionReference, condition)
    // Goes through studentpatients collection and find a patient assigned to a specific user
    const q = query(collection(db, "studentPatients"), where("studentId", "==", id));

    const querySnapshot = await getDocs(q);

    return querySnapshot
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
