import { Timestamp } from "firebase/firestore";

export class Order {
  /**
   * The order's unique identifier.
   */
  id: string;

  /**
   * The ID of the medication ordered.
   */
  medId: string;

  /**
   * The name of the medication ordered.
   */
  medName: string;

  /**
   * The route of administration for the medication ordered.
   */
  route: string;

  /**
   * The dosage of the medication ordered. This should be a multiple of the
   * medication's single dose amount (which is found in the medication's name).
   * As of the time of writing, dosage has no functionality within the MAR or
   * Provider Orders - it is merely a display value.
   */
  dosage: string;

  /**
   * The number of times a nurse has to administer a medication. This is the
   * number of times a nurse has to scan a medication's barcode to fully
   * administer it.
   */
  quantity: number;

  /**
   * The number of times a nurse has administered a medication. This can be
   * greater than the quantity ordered.
   */
  quantityGiven: number;

  /**
   * Additional notes or instructions about the order.
   */
  order: string;

  /**
   * The signature of the provider who ordered the medication.
   */
  signature: string;

  /**
   * The scheduled date and time on when to administer the medication.
   */
  startDate: Timestamp;

  /**
   * The last date and time on when to administer the medication.
   */
  endDate: Timestamp;


  // givenDate?: Date;            // date/time when the med was given to the patient

  /**
   * Flag indicating whether the order has been fully administered or not.
   */
  administered: boolean;

  
  // recurrence?: string;

  /**
   * The date the order was created.
   */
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

  /**
   * @returns The ID of the order's medication.
   */
  getMedId() {
    return this.medId;
  }

  /**
   * @returns Whether the medication has been fully/excessively administered or not.
   */
  isAdministered() {
    return this.quantityGiven >= this.quantity;
  }

  /**
   * Prepares the Order's format for Firebase by converting the order to a JSON object, 
   * with the JSON object's dates being Timestamps.
   * 
   * @returns an Order represented as JSON.
   */
  toFirebase() {
    let obj = JSON.parse(JSON.stringify(Object.assign({}, this)))
    obj.startDate = Timestamp.fromMillis(obj.startDate.seconds * 1000);
    obj.endDate = Timestamp.fromMillis(obj.endDate.seconds * 1000);
    obj.dateCreated = Timestamp.fromMillis(obj.dateCreated.seconds * 1000);

    return obj;
  }
}