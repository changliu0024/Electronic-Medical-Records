import { Injectable } from '@angular/core';
import { ComponentStore, tapResponse } from '@ngrx/component-store';
import { Observable } from 'rxjs';
import { map, switchMap, tap } from 'rxjs/operators';
import { PatientService } from 'src/app/services/patient.service';
import { Patient } from 'src/app/types/patient.type';

export interface PatientDashboardState {
  patient: Patient;
}

@Injectable()
export class PatientDashboardStore extends ComponentStore<PatientDashboardState> {
  constructor(private patientService: PatientService) {
    super({ patient: new Patient() });
  }

  // Selectors
  readonly patient$: Observable<Patient> = this.select((state) => state.patient);

  // Reducers
  readonly setPatient = this.updater((state: PatientDashboardState, patient: Patient) => ({ patient: patient }));

  // Effects
  readonly getPatient = this.effect((params$: Observable<{ patientId: string; collection: string }>) => {
    return params$.pipe(
      switchMap((params) =>
        this.patientService.getPatient(params.patientId, params.collection).pipe(
          tapResponse(
            (snapshot) => {
              const patient = this.getPatientFromSnapshot(snapshot);
              this.setPatient(patient);
            },
            (error) => console.error('Unable to retrieve patient:', error)
          )
        )
      )
    );
  });

  // Utility function
  getPatientFromSnapshot(snapshot: any): Patient {
    let patient = new Patient();
    let obj = { id: snapshot.payload.id, ...(snapshot.payload.data() as object) };
    Object.assign(patient, obj);
    patient.toJSObject();
    return patient;
  }
}
