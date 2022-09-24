/**
 * Service used to get information about the developers for the About Us page.
 */

import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { collection, getDocs, getFirestore } from 'firebase/firestore';
import { getDownloadURL, getStorage, ref } from 'firebase/storage';
import { from } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  aboutUsPicturesPath,
  COLLECTION_DEVELOPERS,
  ERROR_PROFILE_PIC_LOADING,
} from '../../global';
import { Developer } from '../models/developer.model';

@Injectable({
  providedIn: 'root',
})
export class AboutService {
  constructor(private db: AngularFirestore) {}

  /**
   * Retrieves all developer data one time. This function allows us to get data without
   * subscribing to a data source, allowing for less need to clean up subscriptions.
   *
   * @returns
   */
  getDevelopers() {
    const db = getFirestore();

    const collectionRef = collection(db, COLLECTION_DEVELOPERS);
    return from(getDocs(collectionRef)).pipe(
      map((snapshot) =>
        snapshot.docs.map((doc) => {
          let dev = new Developer(doc.data());
          this.setURL(dev);
          return dev;
        })
      )
    );
  }

  /**
   * Sets the imageURL property on the DeveloperProfile object passed to
   * the function. This function is specified to be async because it needs
   * to wait for the getDownloadURL Promise to set the passed
   * DeveloperProfile object's URL before completing.
   *
   * @param dev The DeveloperProfile to get the image URL for.
   */
  private async setURL(dev: Developer) {
    const storage = getStorage();

    // Retrieve url from the specified path
    await getDownloadURL(ref(storage, `${aboutUsPicturesPath}/${dev.imageName}`))
      // If file exists set imageURL to returned url
      .then((url) => {
        dev.imageUrl = url;
      })
      .catch((error) => {
        console.error(ERROR_PROFILE_PIC_LOADING, error);
      });
  }
}
