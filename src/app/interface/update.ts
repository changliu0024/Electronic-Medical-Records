export class Update {
  field: string;
  data: any;

  constructor(field: string, data: any) {
    this.field = field;
    this.data = data;
  }
}