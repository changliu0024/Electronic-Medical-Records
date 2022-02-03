import { Patient } from "./patient.model";

export class User {
  id: string;
  firstName: string;
  middleName: string;
  lastName: string;
  email: string;
  role: string; // permission level
  userID: string;
  patients: Patient[]

  constructor(id?: string, firstName?: string, middleName?: string, lastName?: string,
              role?: string, userID?: string) {
    this.id = id ? id : "";
    this.firstName = firstName ? firstName : "";
    this.middleName = middleName ? middleName : "";
    this.lastName = lastName ? lastName : "";
    this.email = "";
    this.role = role ? role : "student";
    this.userID = userID ? userID : "1234123";
    this.patients = [];
  }

  setId(id: string) {
    this.id = id;
  }

  toJSObject(): void {
    this.patients = this.patients.map((patient) => {
      return new Patient(patient.id,
                          patient.firstName,
                          patient.lastName)
    })
  }

  getStudentId() {
    return this.userID
  }

  getId() {
    return this.id;
  }

  getLastFirstMiddle() {
    return this.middleName ? 
            this.lastName + ", " + this.firstName + " " + this.middleName[0] + "." :
            this.lastName + ", " + this.firstName;
  }
}