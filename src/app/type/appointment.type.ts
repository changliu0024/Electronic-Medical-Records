import { Timestamp } from "firebase/firestore";

export class Order {
  medId: string;
  medName: string;
  route: string;
  dosage: string;
  order: string;
  signature: string;
  startDate: Timestamp; // scheduled date on when to give the patient meds
  endDate: Timestamp;   // ending boundary on when to give the patient meds
  verified: boolean;
  // givenDate?: Date;            // date/time when the med was given to the patient
  administered: boolean;
  // recurrence?: string;
  dateCreated: Timestamp;

  constructor(medId?: string, medName?: string, route?: string, dosage?: string, order?: string, signature?: string, 
              startDate?: Timestamp, endDate?: Timestamp, verified?: boolean,
              administered?: boolean, dateCreated?: Timestamp) {
    this.medId = medId ? medId : "";
    this.medName = medName ? medName : "";
    this.route = route ? route : "";
    this.dosage = dosage ? dosage : "";
    this.order = order ? order : "";
    this.signature = signature ? signature : "";
    this.startDate = startDate ? startDate : Timestamp.now();
    this.endDate = endDate ? endDate : Timestamp.now();
    this.verified = verified != null ? verified : false;
    this.administered = administered != null ? administered : false;
    this.dateCreated = dateCreated ? dateCreated : Timestamp.now();
    // this.givenDate = givenDate ? givenDate : new Date(); // might not need this
  }

  medAdministered() {
    this.administered = true;
  }
}