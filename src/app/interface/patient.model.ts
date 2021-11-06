import { SimPerson } from "./sim-person.model";
import { MedicalCondition } from "./medical-condition.model";
import { ProviderOrder } from "./provider-order";
import { GeneralInfo } from "./general-info.model";
import { Timestamp } from "firebase/firestore"; 


export class Patient {
  uid: string;
  firstName: string;
  lastName: string;
  middleName: string | null;
  dateCreated: Timestamp;
  isVisibleToStudents: boolean;

  // General info
  generalInfo: GeneralInfo;

  interdisciplinaryTeam: SimPerson[]
  activeMedicalProblems: MedicalCondition[]
  allergies: MedicalCondition[]
  
  // Provider orders
  providerOrders: ProviderOrder[]

  constructor(uid?: string, firstName?: string, lastName?: string, middleName?: string, isVisibleToStudents?: boolean, 
              dateCreated?: string, generalInfo?: GeneralInfo, interdisciplinaryTeam?: SimPerson[],
              activeMedicalProblems?: MedicalCondition[], allergies?: MedicalCondition[] ) {
    this.uid = uid ? uid : "";
    this.firstName = firstName ? firstName : "";
    this.lastName = lastName ? lastName : "";
    this.middleName = "";
    this.dateCreated = Timestamp.fromDate(new Date());
    this.isVisibleToStudents = isVisibleToStudents != null ? isVisibleToStudents : false;
    this.generalInfo = generalInfo ? generalInfo : new GeneralInfo();
    this.interdisciplinaryTeam = interdisciplinaryTeam?.length == 0 ? interdisciplinaryTeam : [];
    this.activeMedicalProblems = activeMedicalProblems?.length == 0 ? activeMedicalProblems : [];
    this.allergies = allergies?.length == 0 ? allergies : [];
    this.providerOrders = [];
  }

  getLastFirstMiddle() {
    return this.middleName ? 
            this.lastName + ", " + this.firstName + " " + this.middleName[0] + "." :
            this.lastName + ", " + this.firstName;
  }

  getCodeStatus(): string {
    return this.generalInfo.codeStatus;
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

  toJSObject() {
    this.providerOrders = this.providerOrders.map((order) => {
      return new ProviderOrder(order.date,
                                order.orders,
                                order.signature,
                                order.verified,
                                order.deleted);
    })
  }
}