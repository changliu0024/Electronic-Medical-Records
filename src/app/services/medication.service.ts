import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { map } from 'rxjs/operators';
import { Medication } from '../type/medication.type';

@Injectable({
  providedIn: 'root'
})
export class MedicationService {

  constructor(private db: AngularFirestore) { }

  // Return a copy of the Medication object with the ID parameter removed
  extractMedData(med: Medication): object {
    // Convert Medication object to a JSON object
    let obj = JSON.parse(JSON.stringify(Object.assign({}, med)));
    // Do this since the ID will be the document name
    delete obj.id;

    return obj;
  }

  // Cleans the Medication object by ensuring no whitespaces are on either end
  //  of the properties, and that there are no spaces in the ID
  cleanMedData(med: Medication) {
    med.id = med.id.replace(/\s/g, "");
    med.name = med.name.trim();
    med.routes.forEach((route) => route.trim());
  }

  // Read medication information
  getMedication(id: string) {
    return this.db
            .collection("medications")
            .doc(id)
            .get()
  }

  // Read all medication information
  getMedications() {
    return this.db
            .collection("medications")
            .snapshotChanges()
  }

  // Create
  createMedication(med: Medication) {
    this.cleanMedData(med);
    let obj = this.extractMedData(med);

    // Use "set" method, since we separate the ID from the data; ID
    // is used as the document ID
    this.db.collection('medications')
      .doc(med.id)
      .set(obj)
      .catch(e => {
          console.log(e);
      });
  }

  // Update
  updateMedication(med: Medication) {
    this.cleanMedData(med);
    let obj = this.extractMedData(med);

    try {
      this.db.collection("medications")
        .doc(med.id)
        .set(obj);
    } catch (e) {
      console.log(e);
    }
  }

  // Delete
  deleteMedication(id: string) {
    try {
      this.db.collection('medications')
        .doc(id)
        .delete();
    } catch (e) {
      console.log(e);
    }
  }
}
