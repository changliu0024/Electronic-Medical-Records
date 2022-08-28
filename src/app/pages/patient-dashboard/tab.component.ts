/**
 * tab.component.ts
 *
 * The purpose of this class is to provide base methods for updating a patient's
 * information from a tab.
 *
 * The parent component is assumed to be the PatientDashboard component of this project.
 */

import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Timestamp } from 'firebase/firestore';
import { Observable, Subscription } from 'rxjs';
import { map, skip, takeUntil } from 'rxjs/operators';
import { Patient } from 'src/app/types/patient.type';
import { Update } from '../../types/update.type';
import { PatientDashboardStore } from './state/patient-dashboard.store';

@Component({
  selector: 'app-base',
  template: ` <p>tab works!</p> `,
  styles: [],
})
export class PatientDashboardTabComponent implements OnInit {
  // For loading
  isLoading = true;

  patient$: Observable<Patient>;

  // Event emitter to tell parent component to update patient.
  @Output() updatePatientEvent = new EventEmitter<Update>();

  constructor(patientStore: PatientDashboardStore) {
    this.patient$ = patientStore.patient$.pipe(takeUntil(patientStore.destroy$));
  }

  ngOnInit(): void {}

  startLoading(): void {
    this.isLoading = true;
  }

  stopLoading(): void {
    this.isLoading = false;
  }

  /**
   * toggleDelete
   *
   * @param obj an object containing the property 'deleted' (which must be a boolean value)
   *
   * Toggles the 'deleted' property between true and false.
   */
  toggleDelete(obj: any) {
    if (obj.hasOwnProperty('deleted')) {
      obj.deleted = !obj.deleted;
    } else {
      console.error('Object ', obj, " has no 'deleted' property!");
    }
  }

  /**
   * updatePatient
   *
   * Emit the update to the parent component (the PatientDashboard component),
   * indicating that we update the [field] field of current patient
   *
   * Assumes that data is in an array object.
   * Assumes that each data element contains a date property.
   *
   * Children of the Tab component should override this function if
   * objects do not have a "date" property
   */
  updatePatient(field: string, data: any[], fn?: () => void): void {
    // Create new update object
    let update = new Update(field, data);

    // Reformat update to JSON
    update = JSON.parse(JSON.stringify(update));

    // Reformat datestrings in data to Timestamp
    update.data.forEach((obj: any) => {
      obj.date = Timestamp.fromMillis(obj.date.seconds * 1000);
    });

    this.updatePatientEvent.emit(update);
  }
}
