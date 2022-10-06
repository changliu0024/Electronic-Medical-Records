import { TestBed } from '@angular/core/testing';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { mockPatient } from 'src/testing/mock-data/patients';

import { PatientService } from './patient.service';

const firestoreStub = {
  collection: (name: string) => ({
    doc: (id: string) => ({
      get: () => new Promise((resolve, _reject) => resolve(mockPatient)),
    }),
  }),
};

describe('PatientService', () => {
  let service: PatientService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: AngularFirestore, useValue: firestoreStub }],
    });
    service = TestBed.inject(PatientService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
