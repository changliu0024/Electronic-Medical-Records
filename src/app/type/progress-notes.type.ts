import { Timestamp } from "@firebase/firestore"

export class ProgressNotes {
  date: Timestamp;
  notes: string;
  signature: string;
  deleted: boolean;

  constructor(date?: Timestamp, notes?: string, signature?: string, deleted?: boolean
  ) { 
    this.date = date ? date : Timestamp.fromDate(new Date());
    this.notes = notes ? notes : "";
    this.signature = signature ? signature : ""
    this.deleted = deleted != null ? deleted : false;
  }
}