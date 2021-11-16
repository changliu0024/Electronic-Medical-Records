import { Timestamp } from "@firebase/firestore"

export class ProgressNotes {
  constructor(
    public date: Timestamp,
    public notes: string,
    public signature: string,
    public deleted: boolean
  ) { }
}