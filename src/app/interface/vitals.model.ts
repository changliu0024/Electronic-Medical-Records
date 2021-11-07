export class Vital {
  heartRate: number;
  oxySat: number;
  respirations: number;
  temp: number;

  constructor(heartRate: number, oxySat: number, respirations: number, temp: number) {
    this.heartRate = heartRate;
    this.oxySat = oxySat;
    this.respirations = respirations;
    this.temp = temp;
  }
}