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
import { AuthService } from 'src/app/services/auth.service';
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

  constructor(private patientStore: PatientDashboardStore, private authService: AuthService) {
    this.patient$ = this.patientStore.patient$.pipe(takeUntil(patientStore.destroy$));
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

  updatePatientField(field: string, data: any) {
    this.patientStore.setField({ field: field, data: data });
  }

  /**
   * @returns Whether or not current user has admin role
   */
  get isAdmin(): boolean {
    return this.authService.isCurrentUserAdmin;
  }
}
