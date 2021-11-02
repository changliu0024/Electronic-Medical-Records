import { Patient } from "./patient.model";

export class User {
  uid: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string; // permission level
  studentId: number;
  patients: Patient[]

  constructor(uid?: string, firstName?: string, lastName?: string,
              role?: string) {
    this.uid = uid ? uid : "";
    this.firstName = firstName ? firstName : "";
    this.lastName = lastName ? lastName : "";
    this.email = "";
    this.role = role ? role : "student";
    this.studentId = 0;
    this.patients = [];
  }
}