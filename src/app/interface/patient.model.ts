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

  getFullName() {
    return this.middleName ? 
            this.lastName + ", " + this.middleName + " " + this.firstName :
            this.lastName + ", " + this.firstName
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