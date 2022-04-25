/**
 * Used to hold information about an update to be sent to the backend.
 */
export class Update {
  /**
   * The specific field to create/update in a Firestore document.
   */
  field: string;

  /**
   * The data that the Update's field should contain.
   */
  data: any;

  constructor(field: string, data: any) {
    this.field = field;
    this.data = data;
  }
}