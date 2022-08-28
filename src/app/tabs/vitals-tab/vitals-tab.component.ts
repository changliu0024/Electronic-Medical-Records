import { Component, Input, OnInit } from '@angular/core';
import { VITALS_FIELD } from 'src/app/global';
import { AuthService } from 'src/app/services/auth.service';
import { UserService } from 'src/app/services/user.service';
import { PatientDashboardTabComponent } from 'src/app/pages/patient-dashboard/tab.component';
import { ActionName, TableAction, TableEvent } from 'src/app/types/table-action.enum';
import { TableColumn } from 'src/app/types/table-column.type';
import { Vital } from 'src/app/types/vitals.type';
import { PatientDashboardStore } from 'src/app/pages/patient-dashboard/state/patient-dashboard.store';
import { Patient } from 'src/app/types/patient.type';

@Component({
  selector: 'app-vitals-tab',
  templateUrl: './vitals-tab.component.html',
  styleUrls: ['./vitals-tab.component.scss'],
})
export class VitalsTabComponent extends PatientDashboardTabComponent implements OnInit {
  /**
   * Vitals that can be viewed in the Vitals chart.
   */
  viewableVitals: string[] = [
    'Heart Rate',
    'Oxygen Saturation',
    'Respirations',
    'Temperature',
    'Systolic BP',
    'Diastolic BP',
  ];

  vitals: Vital[] = [];

  constructor(private patientStore: PatientDashboardStore, private authService: AuthService) {
    super(patientStore);
    this.patient$.subscribe((patient: Patient) => {
      this.vitals = patient.vitals;
    });
  }

  ngOnInit(): void {}

  /**
   *
   * @param vital The Vital object to add to the patient's vitals array.
   */
  addVital(vital: Vital) {
    this.vitals.push(vital);
    this.patientStore.setField({ field: 'vitals', data: this.vitals });
  }

  editVital(vital: Vital) {
    console.log('Edit');
    // this.updateVitals();
  }

  /**
   * Deletes a Vital from the local vitals array if the user has the admin role.
   * If the user is not an admin, the function toggles the 'deleted' property of
   * the Vital object.
   *
   * @param vital The Vital to delete.
   */
  deleteVital(vital: Vital): void {
    if (this.isAdmin) {
      this.vitals = this.vitals.filter((v) => v != vital);
    } else {
      this.toggleDelete(vital);
    }
    this.patientStore.setField({ field: 'vitals', data: this.vitals });
  }

  /**
   * Merges the vitals array with an empty array - this triggers the
   * ngOnChanges() in the table component, since pushing to an
   * array is not seen as a change by onChanges().
   */
  updateVitals(): void {
    this.vitals = ([] as any[]).concat(this.vitals);
    this.updatePatient(VITALS_FIELD, this.vitals);
  }

  /**
   * @returns Whether or not current user has admin role
   */
  get isAdmin(): boolean {
    return this.authService.isCurrentUserAdmin;
  }
}
