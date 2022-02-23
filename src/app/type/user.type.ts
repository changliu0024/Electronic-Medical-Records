/**
 * User class
 * 
 * Represents a user for the application.
 */

export class User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string; // permission level
  patientIds: string[]

  constructor(id?: string, email?: string, firstName?: string, lastName?: string,
              role?: string) {
    this.id = id ? id : "";
    this.email = email ? email : "";
    this.firstName = firstName ? firstName : "";
    this.lastName = lastName ? lastName : "";
    this.role = role ? role : "student";      // user objects default to "student" role
    this.patientIds = [];
  }

  setId(id: string) {
    this.id = id;
  }

  getId() {
    return this.id;
  }

  getLastFirstName() {
    return this.lastName + ", " + this.firstName;
  }

  hasValidEmail() {
    return this.email.match("@calvin.edu") || this.email.match("@students.calvin.edu");
  }
}