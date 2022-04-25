import { Timestamp } from "@firebase/firestore"

/**
 * Holds information about a progress note.
 */
export class ProgressNotes {
  /**
   * The date and time the note was created.
   */
  date: Timestamp;

  /**
   * The text of the note.
   */
  notes: string;

  /**
   * The signature of the individual that wrote the note.
   */
  signature: string;

  /**
   * Indicates whether the note was deleted by the user or not.
   */
  deleted: boolean;

  constructor(date?: Timestamp, notes?: string, signature?: string, deleted?: boolean
  ) { 
    this.date = date ? date : Timestamp.fromDate(new Date());
    this.notes = notes ? notes : "";
    this.signature = signature ? signature : ""
    this.deleted = deleted != null ? deleted : false;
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
}