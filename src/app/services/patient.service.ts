import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { getFirestore, collection, query, where, getDocs, doc, updateDoc } from '@angular/fire/firestore'
import { Patient } from '../type/patient.type';
import { getStorage, ref, uploadBytes } from "firebase/storage";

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
  createPatient(patient: Patient, img?: File) {
    // Convert Patient object to a JSON object
    let obj = JSON.parse(JSON.stringify(Object.assign({}, patient)))

    if(img) {
      patient.setProfilePicName(img.name);
      const storage = getStorage();
      const storageRef = ref(storage, patient.profilePicName);

      uploadBytes(storageRef, img)
        .then((snapshot) => {
          console.log('Image uploaded successfully!');
        })
        .catch((error) => {
          console.error("Error uploading image:", error);
        });
    }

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
