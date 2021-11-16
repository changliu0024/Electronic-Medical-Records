import { Timestamp } from "@firebase/firestore";

export class Vital {
  date: Timestamp;
  heartRate: number;
  oxySat: number;
  respirations: number;
  temp: number;
  deleted: boolean;

  constructor(date: Timestamp, heartRate: number, oxySat: number, respirations: number, temp: number, deleted: boolean) {
    this.date = date;
    this.heartRate = heartRate;
    this.oxySat = oxySat;
    this.respirations = respirations;
    this.temp = temp;
    this.deleted = deleted;
  }
}