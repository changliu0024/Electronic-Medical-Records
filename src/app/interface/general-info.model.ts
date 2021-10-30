export class GeneralInfo {
  codeStatus: string;
  dateOfBirth: Date;
  gender: string;
  weight: number;
  heightFeet: number;
  heightInches: number;
  dateOfDeath: Date | null;

  constructor() {
    this.codeStatus = "";
    this.dateOfBirth = new Date();
    this.gender = "";
    this.weight = 0;
    this.heightFeet = 0;
    this.heightInches = 0;
    this.dateOfDeath = null;
  }
}