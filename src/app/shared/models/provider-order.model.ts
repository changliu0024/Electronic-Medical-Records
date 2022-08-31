import { Timestamp } from 'firebase/firestore';
import { HOUR24_DATE_CONFIG, HOUR24_TIME_CONFIG } from '../../global';

/**
 * The base class for provider orders.
 */
export class ProviderOrder {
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
   * Specifies the type of order: scheduled or PRN.
   */
  type: string;

  /**
   * Additional notes or instructions about the order.
   */
  order: string;

  /**
   * The signature of the provider who ordered the medication.
   */
  signature: string;

  // givenDate?: Date;            // date/time when the med was given to the patient

  // recurrence?: string;

  /**
   * The date the order was created.
   */
  dateCreated: Timestamp;

  startDate: Timestamp | null;

  endDate: Timestamp | null;

  constructor(
    id?: string,
    medId?: string,
    medName?: string,
    route?: string,
    dosage?: string,
    quantity?: number,
    quantityGiven?: number,
    type?: string,
    order?: string,
    signature?: string,
    dateCreated?: Timestamp,
    startDate?: Timestamp | null,
    endDate?: Timestamp | null
  ) {
    this.id = id ? id : '' + Date.now(); // Set order ID to be the date in milliseconds
    this.medId = medId ? medId : '';
    this.medName = medName ? medName : '';
    this.route = route ? route : '';
    this.dosage = dosage ? dosage : '';
    this.quantity = quantity ? quantity : 0;
    this.quantityGiven = quantityGiven ? quantityGiven : 0;
    this.type = type ? type : '';
    this.order = order ? order : '';
    this.signature = signature ? signature : '';
    this.dateCreated = dateCreated ? dateCreated : Timestamp.now();
    this.startDate = startDate ? startDate : null;
    this.endDate = endDate ? endDate : null;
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
  get administered() {
    return this.quantityGiven >= this.quantity;
  }

  get isScheduled() {
    return this.type === 'Scheduled';
  }

  get isPRN() {
    return this.type === 'PRN';
  }

  getAdministeredString() {
    if (this.quantityGiven > this.quantity) {
      return 'Overdosed';
    } else if (this.quantityGiven === this.quantity) {
      return 'Yes';
    } else if (this.quantityGiven > 0 && this.quantityGiven < this.quantity) {
      return 'Partial';
    } else {
      return 'No';
    }
  }

  /**
   * @returns A date as string, formatted as 'DD/MM/YYYY @ HH:MM' (24-hour time).
   */
  getDateString(separator: string) {
    return this.startDate?.toDate().toLocaleString([], HOUR24_DATE_CONFIG).replace(',', ` ${separator}`);
  }

  get startTimeString(): string {
    return this.startDate ? this.startDate.toDate().toLocaleString([], HOUR24_TIME_CONFIG) : 'undefined';
  }

  get endTimeString(): string {
    return this.endDate ? this.endDate.toDate().toLocaleString([], HOUR24_TIME_CONFIG) : 'undefined';
  }

  /**
   * @returns The end date as string, formatted as 'DD/MM/YYYY @ HH:MM' (24-hour time).
   */
  getDateCreatedString(separator?: string) {
    separator = separator ? separator : '@';
    return this.dateCreated.toDate().toLocaleString([], HOUR24_DATE_CONFIG).replace(',', ` ${separator}`);
  }
}
