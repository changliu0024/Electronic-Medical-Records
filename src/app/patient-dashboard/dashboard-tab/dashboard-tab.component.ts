/**
 * tab.component.ts
 *
 * The purpose of this class is to provide base methods for updating a patient's
 * information from a tab.
 *
 * The parent component is assumed to be the PatientDashboard component of this project.
 */

import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { AuthService } from 'src/app/shared/services/auth.service';
import { Patient } from 'src/app/shared/models/patient.model';
import { PatientDashboardStore } from '../state/patient-dashboard.store';

@Component({
  selector: 'app-base',
  template: ` <p>tab works!</p> `,
  styles: [],
})
export class PatientDashboardTabComponent implements OnInit {
  // For loading
  isLoading = true;

  patient$: Observable<Patient>;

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
