import { SimPerson } from "./sim-person.model";
import { MedicalCondition } from "./medical-condition.model";
import { ProviderOrder } from "./provider-order";

export interface Patient {
  uid: string;
  firstName: string;
  lastName: string;
  middleName: string | null;
  dateCreated: Date;
  isVisibleByStudents: boolean;

  // General info
  codeStatus: string;
  dateOfBirth: Date;
  gender: string;
  weight: number;
  heightFeet: number;
  heightInches: number;
  dateOfDeath: Date | null;

  interdisciplinaryTeam: SimPerson[]
  activeMedicalProblems: MedicalCondition[]
  allergies: MedicalCondition[]
  
  // Provider orders
  providerOrders: ProviderOrder[]
}