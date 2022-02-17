import { Timestamp } from "@firebase/firestore"

export class ProviderOrder {
  date: Timestamp;
  orders: string;
  signature: string;
  verified: boolean;
  deleted: boolean;

  constructor(date: Timestamp, orders: string, signature: string, verified: boolean, deleted: boolean
  ) { 
    this.date = date ? date : Timestamp.fromDate(new Date());
    this.orders = orders ? orders : "";
    this.signature = signature ? signature : ""
    this.verified = verified != null ? verified : false;
    this.deleted = deleted != null ? deleted : false;
  }
}