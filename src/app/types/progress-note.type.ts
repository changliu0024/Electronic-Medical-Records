import { Timestamp } from "@firebase/firestore"
import { hour24DateOptions } from "../global";

/**
 * Holds information about a progress note.
 */
export class ProgressNote {
  /**
   * The order's unique identifier.
   */
  id: string;

  /**
   * The date and time the note was created.
   */
  date: Timestamp;

  /**
   * The title of the note.
   */
  title: string;

  /**
   * The text of the note.
   */
  content: string;

  /**
   * The signature of the individual that wrote the note.
   */
  signature: string;

  constructor(id?: string, date?: Timestamp, title?: string, content?: string, signature?: string) { 
    this.id = id ? id : '' + Date.now(); // Set note ID to be the date in milliseconds
    this.date = date ? date : Timestamp.fromDate(new Date());
    this.title = title ? title : '';
    this.content = content ? content : '';
    this.signature = signature ? signature : '';
  }
  
  /**
   * Prepares the ProgressNotes's format for Firebase by converting the note to a JSON object, 
   * with the JSON object's date being a Timestamp.
   * 
   * @returns a ProgressNote represented as JSON.
   */
  toFirebase() {
    let obj = JSON.parse(JSON.stringify(Object.assign({}, this)))
    obj.date = Timestamp.fromMillis(obj.date.seconds * 1000);

    return obj;
  }

  /**
   * @returns A date as string, formatted as 'DD/MM/YYYY @ HH:MM' (24-hour time).
   */
   get dateString() {
    return this.date.toDate().toLocaleString([], hour24DateOptions).replace(',', ' at');
  }
}