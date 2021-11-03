import { SimPerson } from "./sim-person.model";
import { MedicalCondition } from "./medical-condition.model";
import { ProviderOrder } from "./provider-order";
import { GeneralInfo } from "./general-info.model";
import { SimpleChange } from "@angular/core";

export class Patient {
  uid: string;
  firstName: string;
  lastName: string;
  middleName: string | null;
  dateCreated: any;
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
    this.dateCreated = 0;
    this.isVisibleToStudents = isVisibleToStudents != null ? isVisibleToStudents : false;
    this.generalInfo = generalInfo ? generalInfo : new GeneralInfo();
    this.interdisciplinaryTeam = interdisciplinaryTeam?.length == 0 ? interdisciplinaryTeam : [];
    this.activeMedicalProblems = activeMedicalProblems?.length == 0 ? activeMedicalProblems : [];
    this.allergies = allergies?.length == 0 ? allergies : [];
    this.providerOrders = [];
  }

  getFullName() {
    return this.middleName ? 
            this.lastName + ", " + this.middleName + " " + this.firstName :
            this.lastName + ", " + this.firstName
  }

  setDates() {
    this.dateCreated = this.dateCreated.toDate();
  }
}