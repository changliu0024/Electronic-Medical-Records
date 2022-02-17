import { SimPerson } from "./sim-person.model";
import { MedicalCondition } from "./medical-condition.model";
import { ProviderOrder } from "./provider-order";
import { GeneralInfo } from "./general-info.model";
import { Timestamp } from "firebase/firestore"; 
import { Vital } from "./vitals.model";
import { ProgressNotes } from './progress-notes.model';
import { Assessment } from "./assessment.model";
import { Appointment, appointments } from "../services/mar.service"; //@todo: Remove this later


export class Patient {
  id: string;           // id is used as MRN throughout app
  firstName: string;
  lastName: string;
  middleName: string | null;
  dateCreated: Timestamp;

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

  constructor(id?: string, firstName?: string, lastName?: string, studentId?: string) {
    this.id = id ? id : "";
    this.firstName = firstName ? firstName: "";
    this.lastName = lastName ? lastName : "";
    this.middleName = "";
    this.dateCreated = Timestamp.fromDate(new Date());
    this.studentId = studentId ? studentId : "";
    this.generalInfo = new GeneralInfo();
    this.interdisciplinaryTeam = [];
    this.activeMedicalProblems = [];
    this.allergies = [];
    this.providerOrders = [];
    this.progressNotes = [];
    this.assessments = [];
    this.vitals = [];
    this.medApts = appointments;
    
  }

  getId() {
    return this.id;
  }

  getStudentId() {
    return this.studentId;
  }

  getLastFirstMiddle() {
    return this.middleName ? 
            this.lastName + ", " + this.firstName + " " + this.middleName[0] + "." :
            this.lastName + ", " + this.firstName;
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

  getHeightString(): string {
    let feet = Math.floor(this.generalInfo.heightInches / 12);
    let inches = this.generalInfo.heightInches % feet;
    return "" + feet + "\'" + inches + "\""; 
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

  toJSObject(): void {
    this.providerOrders = this.providerOrders.map((order) => {
      return new ProviderOrder(order.date,
                                order.orders,
                                order.signature,
                                order.verified,
                                order.deleted);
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
      return new Appointment(apt.medID,
                              apt.startDate,
                              apt.endDate);
    })
  }
}