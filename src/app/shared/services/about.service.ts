/**
 * Service used to get information about the developers for the About Us page.
 */

import { Injectable } from '@angular/core';
import { collection, doc, getDoc, getDocs, getFirestore } from 'firebase/firestore';
import { getDownloadURL, getStorage, ref } from 'firebase/storage';
import { aboutUsPicturesPath, COLLECTION_DEVELOPERS, ERROR_PROFILE_PIC_LOADING } from '../../global';
import { Developer } from '../../types/developer.type';

@Injectable({
  providedIn: 'root',
})
export class AboutService {
  constructor() {}

  /**
   * Retrieves a developer's data one time. This function allows us to get data without
   * subscribing to a data source, allowing for less need to clean up subscriptions.
   *
   * @param id The ID of the developer document to retrieve.
   * @returns Promise to load developer data.
   */
  async getDeveloper(id: string): Promise<Developer | null> {
    // Set up and execute query
    const db = getFirestore();
    const docRef = doc(db, COLLECTION_DEVELOPERS, id);
    const docSnap = await getDoc(docRef);

    // Return result of query
    if (docSnap.exists()) {
      let dev = new Developer(docSnap.data());
      return dev;
    } else {
      return null;
    }
  }

  /**
   * Retrieves all developer data one time. This function allows us to get data without
   * subscribing to a data source, allowing for less need to clean up subscriptions.
   *
   * @returns Promise to load all developer data.
   */
  async getDevelopers(): Promise<Developer[]> {
    // Set up query
    const db = getFirestore();
    const collRef = collection(db, COLLECTION_DEVELOPERS);
    const collSnap = await getDocs(collRef);

    // Map each document to a DeveloperProfile object, and return the array
    let devs = collSnap.docs.map((doc) => {
      let dev = new Developer(doc.data());

      // Get image URL for dev profile
      this.setURL(dev);

      return dev;
    });

    return devs;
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
