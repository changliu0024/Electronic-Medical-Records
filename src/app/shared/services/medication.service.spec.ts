import { TestBed } from '@angular/core/testing';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { mockMedication } from 'src/testing/mock-data/medications';

import { MedicationService } from './medication.service';

const firestoreStub = {
  collection: (name: string) => ({
    doc: (id: string) => ({
      get: () => new Promise((resolve, _reject) => resolve(mockMedication)),
    }),
  }),
};

describe('MedicationService', () => {
  let service: MedicationService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: AngularFirestore, useValue: firestoreStub }],
    });
    service = TestBed.inject(MedicationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
