import { Timestamp } from "@firebase/firestore";

export class GeneralInfo {
  codeStatus: string;
  age: number;
  sex: string;
  weight: number;
  heightInches: number;

  constructor() {
    this.codeStatus = "";
    this.age = 0;
    this.sex = "";
    this.weight = 0;
    this.heightInches = 0;
  }
}