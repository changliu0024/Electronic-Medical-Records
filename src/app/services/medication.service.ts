import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { map } from 'rxjs/operators';
import { Medication } from '../interface/medication.model';

@Injectable({
  providedIn: 'root'
})
export class MedicationService {

  constructor(private db: AngularFirestore) { }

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
    // Convert Medication object to a JSON object
    let obj = JSON.parse(JSON.stringify(Object.assign({}, med)));
    // Do this since the ID will be the document name
    delete obj.id;

    this.db.collection('medications')
      .doc(med.id)
      .set(obj)
      .then(res => {
          console.log(res);
      })
      .catch(e => {
          console.log(e);
      });
  }

  // Update
  async setMedication(id: string, data: any) {
    try {
      const res = await this.db
        .collection("medications")
        .doc(id)
        .update(data);
    } catch (e) {
      console.log(e);
    }
  }
}
