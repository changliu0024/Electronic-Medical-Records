import { Timestamp } from "firebase/firestore";

export class Order {
  id: string;
  medId: string;
  medName: string;
  route: string;
  dosage: string;
  quantity: number;
  quantityGiven: number;
  order: string;
  signature: string;
  startDate: Timestamp; // scheduled date on when to give the patient meds
  endDate: Timestamp;   // ending boundary on when to give the patient meds
  // givenDate?: Date;            // date/time when the med was given to the patient
  administered: boolean;
  // recurrence?: string;
  dateCreated: Timestamp;

  constructor(id?: string, medId?: string, medName?: string, route?: string, dosage?: string, quantity?: number, 
    quantityGiven?: number, order?: string, signature?: string, startDate?: Timestamp, endDate?: Timestamp,
    administered?: boolean, dateCreated?: Timestamp) {
    this.id = id ? id : "";
    this.medId = medId ? medId : "";
    this.medName = medName ? medName : "";
    this.route = route ? route : "";
    this.dosage = dosage ? dosage : "";
    this.quantity = quantity ? quantity : 0;
    this.quantityGiven = quantityGiven ? quantityGiven : 0;
    this.order = order ? order : "";
    this.signature = signature ? signature : "";
    this.startDate = startDate ? startDate : Timestamp.now();
    this.endDate = endDate ? endDate : Timestamp.now();
    this.administered = administered != null ? administered : false;
    this.dateCreated = dateCreated ? dateCreated : Timestamp.now();
    // this.givenDate = givenDate ? givenDate : new Date(); // might not need this
  }

  getMedId() {
    return this.medId;
  }

  isAdministered() {
    return this.quantityGiven >= this.quantity;
  }

  toFirebase() {
    let obj = JSON.parse(JSON.stringify(Object.assign({}, this)))
    obj.startDate = Timestamp.fromMillis(obj.startDate.seconds * 1000);
    obj.endDate = Timestamp.fromMillis(obj.endDate.seconds * 1000);
    obj.dateCreated = Timestamp.fromMillis(obj.dateCreated.seconds * 1000);

    return obj;
  }
}