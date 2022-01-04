import { Timestamp } from "@firebase/firestore";

export class Vital {
  date: Timestamp;
  heartRate: number;
  oxySat: number;
  respirations: number;
  temp: number;
  systolic: number;
  diastolic: number;
  deleted: boolean;

  constructor(date: Timestamp, heartRate: number, oxySat: number, respirations: number, temp: number, systolic: number, diastolic: number, deleted: boolean) {
    this.date = date;
    this.heartRate = heartRate;
    this.oxySat = oxySat;
    this.respirations = respirations;
    this.temp = temp;
    this.systolic = systolic;
    this.diastolic = diastolic;
    this.deleted = deleted;
  }

  isHeartRateWithinNormalRange(): boolean {
    return this.heartRate >= 40 && this.heartRate <= 100;
  }

  isOxySatWithinNormalRange(): boolean {
    return this.oxySat >= 95 && this.oxySat <= 100;
  }

  isRespirationsWithinNormalRange(): boolean {
    return this.respirations >= 12 && this.respirations <= 25;
  }

  isTempWithinNormalRange(): boolean {
    return this.temp >= 97 && this.temp <= 99;
  }

  isSystolicWithinNormalRange(): boolean {
    return this.systolic < 180;
  }

  isDiastolicWithinNormalRange(): boolean {
    return this.diastolic < 120;
  }
}