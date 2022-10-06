import { of } from 'rxjs';
import { mockMedications } from '../mock-data/medications';

export class MockMedicationService {
  getAllMedications() {
    return of(mockMedications);
  }

  upsertMedication() {
    return of(void 0);
  }

  deleteMedication() {
    return of(void 0);
  }
}
