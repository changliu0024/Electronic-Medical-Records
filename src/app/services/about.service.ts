import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { getFirestore, collection, query, where, getDocs, doc } from '@angular/fire/firestore'
import { DeveloperProfile } from '../type/dev-profile.type';
import { getStorage, ref, uploadBytes } from "firebase/storage";

@Injectable({
  providedIn: 'root'
})
export class AboutService {
  constructor(private db: AngularFirestore) { }

  // Read developer information
  getDeveloper(id: string) {
    return this.db
      .doc(id)
      .snapshotChanges();
  }
  
  // Read all developer information
  getDevelopers() {
    return this.db
            .collection("developers")
            .snapshotChanges()
  }
}
