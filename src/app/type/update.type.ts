/**
 * Update class
 * 
 * Used to hold information about an update to be sent to the backend.
 * 'field': the specific field to create/update in Firestore
 * 'data': the data that the field should contain
 */

export class Update {
  field: string;
  data: any;

  constructor(field: string, data: any) {
    this.field = field;
    this.data = data;
  }
}