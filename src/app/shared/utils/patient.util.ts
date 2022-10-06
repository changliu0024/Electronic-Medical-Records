import { Patient } from '../models/patient.model';

export function getPatientFromSnapshot(snapshot: any): Patient {
  const patient = new Patient();
  const obj = {
    id: snapshot.payload.id,
    ...(snapshot.payload.data() as object),
  };
  Object.assign(patient, obj);
  patient.toJSObject();
  return patient;
}
