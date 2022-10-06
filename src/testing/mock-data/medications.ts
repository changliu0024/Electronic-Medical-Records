import { Medication } from 'src/app/shared/models/medication.model';

export const mockMedication = new Medication('med1', 'Alcohol', ['Oral', 'IV']);

export const mockMedications = [
  new Medication('med1', 'Alcohol', ['Oral', 'IV']),
  new Medication('med2', 'Painkiller', ['SQ']),
];
