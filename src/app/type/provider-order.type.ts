import { Timestamp } from "@firebase/firestore"

export class ProviderOrder {
  currentDate: Timestamp;
  medId: string;
  dosage: string;
  order: string;
  signature: string;
  startDate: Timestamp;
  endDate: Timestamp;
  verified: boolean;
  deleted: boolean;

  constructor(
    medId: string,
    dosage: string,
    order: string, 
    signature: string,
    startDate: Timestamp,
    endDate: Timestamp,
    verified: boolean, 
    deleted: boolean
  ) { 
    this.currentDate = Timestamp.fromDate(new Date());
    this.medId = medId ? medId : "";
    this.dosage = dosage ? dosage : "";
    this.order = order ? order : "";
    this.signature = signature ? signature : "";
    this.startDate = startDate ? startDate : Timestamp.fromDate(new Date());
    this.endDate = endDate ? endDate : Timestamp.fromDate(new Date());
    this.verified = verified != null ? verified : false;
    this.deleted = deleted != null ? deleted : false;
  }
}