import { Timestamp } from "@firebase/firestore";

export class Vital {
  date: Timestamp;    // primary key
  heartRate: number;
  oxySat: number;     // oxygen saturation
  respirations: number;
  temp: number;
  systolic: number;   // systolic blood pressure
  diastolic: number;  // diastolic blood pressure
  deleted: boolean;

  constructor(date?: Timestamp, heartRate?: number, oxySat?: number, respirations?: number, temp?: number, systolic?: number, diastolic?: number, deleted?: boolean) {
    this.date = date ? date : Timestamp.fromDate(new Date());
    this.heartRate = heartRate ? heartRate : 0;
    this.oxySat = oxySat ? oxySat : 0;
    this.respirations = respirations ? respirations : 0;
    this.temp = temp ? temp : 0;
    this.systolic = systolic ? systolic : 0;
    this.diastolic = diastolic ? diastolic : 0;
    this.deleted = deleted != null ? deleted : false;
  }

  toFirebase() {
    let obj = JSON.parse(JSON.stringify(Object.assign({}, this)))
    obj.date = Timestamp.fromMillis(obj.date.seconds * 1000);

    return obj;
  }

  isHeartRateWithinNormalRange(): boolean {
    return this.heartRate >= 40 && this.heartRate <= 100;
  }

  isOxySatWithinNormalRange(): boolean {
    return this.oxySat >= 92 && this.oxySat <= 100;
  }

  isRespirationsWithinNormalRange(): boolean {
    return this.respirations >= 12 && this.respirations <= 25;
  }

  isTempWithinNormalRange(): boolean {
    return this.temp >= 36.1 && this.temp <= 37.2;
  }

  isSystolicWithinNormalRange(): boolean {
    return this.systolic < 180;
  }

  isDiastolicWithinNormalRange(): boolean {
    return this.diastolic >= 60 && this.diastolic <= 100;
  }
}