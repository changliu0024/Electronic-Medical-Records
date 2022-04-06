import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { getFirestore, collection, query, where, getDocs, doc } from '@angular/fire/firestore'
import { Patient } from '../type/patient.type';
import { getStorage, ref, uploadBytes } from "firebase/storage";
import { arrayUnion, deleteDoc } from 'firebase/firestore';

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
      .snapshotChanges();
  }

  // Create
  createPatient(patient: Patient, img?: File, fn?: () => void) {
    // Convert Patient object to a JSON object
    let obj = JSON.parse(JSON.stringify(Object.assign({}, patient)))
    if(img) {
      patient.setProfilePicName(img.name);
      const storage = getStorage();
      const storageRef = ref(storage, patient.getProfilePicURL());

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
      .doc(patient.getId())
      .set(obj)
      .then(fn)
      .catch(e => {
        console.log(e);
    });
  }

  // Delete
  async deletePatient(id: string) {
    this.db.collection('patients')
      .doc(id)
      .delete()
      .catch((err) => {
        console.log("Error deleting patient:", err);
      })
  }

  createStudentPatient(patient: Patient) {
    // Convert Patient object to a JSON object
    let obj = JSON.parse(JSON.stringify(Object.assign({}, patient)))

    // Use "add" method to create unique ID as 
    // patient ID cannot be used for the document ID
    this.db.collection('studentPatients').add(obj)
    .then(res => {
        console.log(res);
    })
    .catch(e => {
        console.log(e);
    })
  }

  // Update
  async setPatient(id: string, data: any, col: string) {
    try {
      const res = await this.db
        .collection(col)
        .doc(id)
        .update(data);
    } catch (e) {
      console.log(e);
    }
  }

  // Update
  updateField(id: string, field: string, data: any) {
    const updateRef = this.db.collection("patients").doc(id);
    updateRef.update({
      [field]: arrayUnion(data)
    })
  }

  // Check both student id and patient id and returns querySnapshot of document that fits condition
  // Used 
  async patientDuplicateCheck(id: string, patientId:string, col: string) {
    const db = getFirestore();

    // query(collectionReference, condition)
    // Goes through studentpatients collection and find a patient assigned to a specific user
    const q = query(collection(db, col), where("studentId", "==", id), where("id", "==", patientId));

    const querySnapshot = await getDocs(q);

    return querySnapshot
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

  /*
   * @parameter: studentList: string, patientId: string, col: string
   *
   * @Description: Delete patients/studentPatients document based on student id and patient id
   */
  deleteStudentPatient(studentId: string, patientuid: string, col: string) {
    const db = getFirestore();
    let counter = 0;
    let deleted = true;
    
    // Retrieve document(s) that matches provided arguments
    this.patientDuplicateCheck(studentId, patientuid, col).then(
      patientuid => {
        console.log("size: ", patientuid.size)
        counter++;
        if(!patientuid.empty){
          // Delete all matching document(s)
          patientuid.forEach(document => deleteDoc(doc(db, col, document.id)));
        }
        // When delete failed at any point
        else if(counter >= (patientuid.size - 1) && !deleted) {
          alert("Deletion failed for one or more student(s)")
        }
        else{
          deleted = false;
          console.log("deleteStudentPatient: ", patientuid, " does not exist");
        }
      }
    )
    console.log("deleteStudentPatient working!");
  }
}
