import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { developersCollectionName } from '../global';

@Injectable({
  providedIn: 'root'
})
export class AboutService {
  constructor(private db: AngularFirestore) { }

  /**
   * 
   * @param id The identifier for the document to retrieve.
   * @returns Observable for the specified Firebase document.
   */
  getDeveloper(id: string) {
    return this.db.collection(developersCollectionName).doc(id).snapshotChanges();
  }
  
  /**
   * 
   * @returns Observable of the "developers" Firestore collection.
   */
  getDevelopers() {
    return this.db.collection(developersCollectionName).snapshotChanges()
  }
}
