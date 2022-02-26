/**
 * Patient class
 * 
 * Used to represent a patient. Contains methods that help
 * programmer interface with Patient object.
 */

import { SimPerson } from "./sim-person.type";
import { MedicalCondition } from "./medical-condition.type";
import { ProviderOrder } from "./provider-order.type";
import { GeneralInfo } from "./general-info.type";
import { Timestamp } from "firebase/firestore"; 
import { Vital } from "./vitals.type";
import { ProgressNotes } from './progress-notes.type';
import { Assessment } from "./assessment.type";
import { Appointment } from "./appointment.type";


export class Patient {
  id: string;           // id is used as MRN throughout app
  firstName: string;
  lastName: string;
  middleName: string | null;
  dateCreated: Timestamp;
  currentDate: Timestamp; // used to build all other times around a set time

  // studentPatient identification values
  studentId: string;

  // General info
  generalInfo: GeneralInfo;

  interdisciplinaryTeam: SimPerson[];
  activeMedicalProblems: MedicalCondition[];
  allergies: MedicalCondition[];
  
  // Provider orders
  providerOrders: ProviderOrder[];
  progressNotes: ProgressNotes[];

  // Nursing Assessment
  assessments: Assessment[];
  
  // Vitals
  vitals: Vital[];

  // Medical Appointments
  medApts: Appointment[];

  // Profile picture URL
  profilePicName?: string;

  constructor(id?: string, firstName?: string, lastName?: string, studentId?: string) {
    this.id = id ? id : "";
    this.firstName = firstName ? firstName: "";
    this.lastName = lastName ? lastName : "";
    this.middleName = "";
    this.dateCreated = Timestamp.fromDate(new Date());
    this.currentDate = Timestamp.fromDate(new Date());
    this.studentId = studentId ? studentId : "";
    this.generalInfo = new GeneralInfo();
    this.interdisciplinaryTeam = [];
    this.activeMedicalProblems = [];
    this.allergies = [];
    this.providerOrders = [];
    this.progressNotes = [];
    this.assessments = [];
    this.vitals = [];
    this.medApts = [];
  }

  getId() {
    return this.id;
  }

  getStudentId() {
    return this.studentId;
  }

  getLastFirstMiddleName() {
    return this.middleName ? 
            this.lastName + ", " + this.firstName + " " + this.middleName[0] + "." :
            this.lastName + ", " + this.firstName;
  }

  getCurrentDateAsDate(): Date {
    return this.currentDate.toDate();
  }

  getCurrentDateAsTimestamp(): Timestamp {
    return this.currentDate;
  }

  getCodeStatus(): string {
    return this.generalInfo.codeStatus.toUpperCase();
  }

  getAge(): number {
    return this.generalInfo.age;
  }

  getSex() {
    switch(this.generalInfo.sex.toUpperCase()) {
      case "F": return "Female";
      case "M": return "Male";
      default: return "Other";
    }
  }

  getWeight(): number {
    return this.generalInfo.weight;
  }

  getBMI(): number {
    try {
      return Math.round(703 * this.generalInfo.weight / 
                        Math.pow(this.generalInfo.heightInches, 2)
                        * 100) / 100; // to get 2 decimal precision
    } catch (err) {
      console.error(err)
      return -1;
    };
  }

  getIsolation(): string {
    return this.generalInfo.isolation;
  }

  getHeightString(): string {
    let feet = Math.floor(this.generalInfo.heightInches / 12);
    let inches = this.generalInfo.heightInches % feet;
    return "" + feet + "\'" + inches + "\""; 
  }

  getProfilePicURL(): string {
    return this.id + "/" + this.profilePicName;
  }

  setId(id: string): void {
    this.id = id;
  }

  setStudentId(sid: string): void {
    this.studentId = sid;
  }

  setHeight(heightInches: number): void {
    this.generalInfo.heightInches = heightInches;
  }

  /**
   * setProfilePicName
   * 
   * @param imgName name of the image used for the user's profile picture
   * @description in Firebase, image paths are of the form <id>/profile.<jpg|png|gif>
   * 
   */
  setProfilePicName(imgName: string) {
    this.profilePicName = imgName;
  }

  toJSObject(): void {
    this.providerOrders = this.providerOrders.map((provOrder) => {
      return new ProviderOrder( 
        provOrder.medId,
        provOrder.dosage,
        provOrder.order,
        provOrder.signature,
        provOrder.startDate,
        provOrder.endDate,
        provOrder.verified,
        provOrder.deleted);
    })

    this.progressNotes = this.progressNotes.map((note) => {
      return new ProgressNotes(note.date,
        note.notes,
        note.signature,
        note.deleted);
    })

    this.vitals = this.vitals.map((vital) => {
      return new Vital(vital.date,
                        vital.heartRate,
                        vital.oxySat,
                        vital.respirations,
                        vital.temp,
                        vital.systolic,
                        vital.diastolic,
                        vital.deleted);
    })

    this.medApts = this.medApts.map((apt) => {
      return new Appointment(apt.medId, apt.dosage, apt.startDate as Timestamp, apt.endDate as Timestamp, apt.administered);
    })
  }
}