import { SimPerson } from "./sim-person.model";
import { MedicalCondition } from "./medical-condition.model";
import { ProviderOrder } from "./provider-order";
import { GeneralInfo } from "./general-info.model";

export class Patient {
  uid: string;
  firstName: string;
  lastName: string;
  middleName: string | null;
  dateCreated: any;
  isVisibleByStudents: boolean;

  // General info
  generalInfo: GeneralInfo;

  interdisciplinaryTeam: SimPerson[]
  activeMedicalProblems: MedicalCondition[]
  allergies: MedicalCondition[]
  
  // Provider orders
  providerOrders: ProviderOrder[]

  constructor() {
    this.uid = "";
    this.firstName = "";
    this.lastName = "";
    this.middleName = "";
    this.dateCreated = 0;
    this.isVisibleByStudents = true;
    this.generalInfo = new GeneralInfo();
    this.interdisciplinaryTeam = [];
    this.activeMedicalProblems = [];
    this.allergies = [];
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