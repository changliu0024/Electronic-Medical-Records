import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { COLLECTION_MEDICATIONS } from '../../global';
import { Medication } from '../../types/medication.type';

@Injectable({
  providedIn: 'root',
})
export class MedicationService {
  constructor(private db: AngularFirestore) {}

  /**
   * Gets a medication snapshot for a single med.
   *
   * @param id The id of the medication to get.
   * @returns A snapshot of the medication.
   */
  getMedication(id: string) {
    return this.db.collection(COLLECTION_MEDICATIONS).doc(id).snapshotChanges();
  }

  /**
   * Gets all medications from the "Medications" Firestore collection.
   *
   * @returns A snapshot of the entire Medications collection.
   */
  getAllMedications() {
    return this.db.collection(COLLECTION_MEDICATIONS).snapshotChanges();
  }

  /**
   * Prepares the Medication object for Firestore before creating/updating it
   * in the backend.
   *
   * @param med The Medication object to create in Firestore.
   * @returns A Promise
   */
  upsertMedication(med: Medication) {
    this.cleanMedData(med);
    const obj = this.extractMedData(med);

    // Use "set" method, since we separate the ID from the data; ID
    // is used as the document ID
    return this.db.collection(COLLECTION_MEDICATIONS).doc(med.id).set(obj);
  }

  /**
   *
   * @param id The ID of the medication to delete from Firestore.
   * @returns A Promise
   */
  deleteMedication(id: string) {
    return this.db.collection(COLLECTION_MEDICATIONS).doc(id).delete();
  }

  /**
   *
   * @param med The Medication object to remove the ID from.
   * @returns A copy of the Medication object with the ID parameter removed.
   */
  extractMedData(med: Medication): object {
    // Convert Medication object to a JSON object
    let obj = JSON.parse(JSON.stringify(Object.assign({}, med)));
    // Do this since the ID will be the document name
    delete obj.id;

    return obj;
  }

  /**
   * Cleans the Medication object by ensuring no whitespaces are on either end
   * of the properties, and that there are no spaces in the ID.
   *
   * @param med The Medication object to clean the data for.
   */
  cleanMedData(med: Medication) {
    med.id = med.id.replace(/\s/g, '');
    med.name = med.name.trim();
    med.routes.forEach((route) => route.trim());
  }
}
