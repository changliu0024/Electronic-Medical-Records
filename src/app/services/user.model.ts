import * as internal from "stream";

import { Patient } from "../interface/patient.model";

export interface User {
  uid: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string; // permission level
  studentId: number;
  patients: [Patient]
}