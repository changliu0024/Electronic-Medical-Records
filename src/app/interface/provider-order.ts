import { Timestamp } from "@firebase/firestore"

export class ProviderOrder {
  constructor(
    public date: Timestamp,
    public orders: string,
    public signature: string,
    public verified: boolean,
    public deleted: boolean
  ) { }
}