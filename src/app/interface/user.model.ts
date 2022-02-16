import { Patient } from "./patient.model";

export class User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string; // permission level
  userID: string;
  patientIds: string[]

  constructor(id?: string, email?: string, firstName?: string, lastName?: string,
              role?: string, userID?: string) {
    this.id = id ? id : "";
    this.email = email ? email : "";
    this.firstName = firstName ? firstName : "";
    this.lastName = lastName ? lastName : "";
    this.role = role ? role : "student";
    this.userID = userID ? userID : "1234123";
    this.patientIds = [];
  }

  setId(id: string) {
    this.id = id;
  }

  getStudentId() {
    return this.userID
  }

  getId() {
    return this.id;
  }

  getLastFirst() {
    return this.lastName + ", " + this.firstName;
  }

  hasValidEmail() {
    return this.email.match("@calvin.edu") || this.email.match("@students.calvin.edu");
  }
}