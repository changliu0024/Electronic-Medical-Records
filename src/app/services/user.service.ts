import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';


@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private db: AngularFirestore) { }

  // Read
  getUser(id: string) {
    return this.db
                .collection("users")
                .doc(id)
                .get()
  }
}
