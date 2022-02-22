/**
 * GeneralInfo class
 * 
 * Used to store general information about a patient.
 * This information is displayed in the patient snapshot on the patient
 * dashboard.
 */

export class GeneralInfo {
  codeStatus: string;
  age: number;
  sex: string;
  weight: number;
  heightInches: number;
  isolation: string;

  constructor() {
    this.codeStatus = "";
    this.age = 0;
    this.sex = "";
    this.weight = 0;
    this.heightInches = 0;
    this.isolation = "";
  }
}