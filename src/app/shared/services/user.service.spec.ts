import { TestBed } from '@angular/core/testing';
import { AngularFirestore } from '@angular/fire/compat/firestore';

import { UserService } from './user.service';

const firestoreStub = {
  collection: (name: string) => ({
    doc: (id: string) => ({
      get: () => new Promise((resolve, _reject) => resolve('user')),
    }),
  }),
};

describe('UserService', () => {
  let service: UserService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: AngularFirestore, useValue: firestoreStub }],
    });
    service = TestBed.inject(UserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
