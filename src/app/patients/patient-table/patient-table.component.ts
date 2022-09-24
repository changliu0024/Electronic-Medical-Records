import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { Table } from 'primeng/table';
import { Subscription } from 'rxjs';
import { PATH_PATIENTS, PATH_PATIENT_DASHBOARD } from 'src/app/patients/patients.global';
import { Patient } from '../../shared/models/patient.model';
import { User } from '../../shared/models/user.model';
import { AuthService } from '../../shared/services/auth.service';

@Component({
  selector: 'app-patient-table',
  templateUrl: './patient-table.component.html',
  styleUrls: ['./patient-table.component.scss'],
})
export class PatientTableComponent implements OnInit, OnDestroy {
  currentUser: User = new User();
  currentUserSub: Subscription;

  /**
   * The PrimeNG table HTML element.
   */
  @ViewChild('patientTable') patientTable: Table | undefined;

  /**
   * The fields to filter the table by when using the search bar.
   */
  tableFilterFields: string[] = ['mrn', 'id', 'firstName', 'lastName'];

  /**
   * Specifies which page the table appears on. Currently,
   * 'main' specifies that the table is on the patient list page.
   */
  @Input() type: string = '';
  @Input() loading: boolean = false;

  /**
   * Array of all patients held by the current user.
   */
  @Input() patients: Patient[] = [];

  @Input() selectedPatients: Patient[] = [];
  @Output() selectedPatientsChange = new EventEmitter<Patient[]>();

  constructor(private router: Router, private authService: AuthService) {
    this.currentUserSub = authService.currentUser$.subscribe((user: User) => {
      this.currentUser = user;
    });
  }

  ngOnInit(): void {}

  ngOnDestroy(): void {
    this.currentUserSub.unsubscribe();
  }
  /**
   * Filters the data in the table based on the text in the search field
   * HTML input element. The data is filtered based on whether the any
   * of the fields in the tableFilterFields array contain the text.
   *
   * @param target The search field HTML input element.
   */
  filterTable(target: EventTarget | null) {
    if (target) {
      this.patientTable?.filterGlobal((target as HTMLInputElement).value, 'contains');
    }
  }

  onRowSelect(event: any) {
    const patient = event.data as Patient;
    this.selectedPatientsChange.emit([patient, ...this.selectedPatients]);
  }

  onRowUnselect(event: any) {
    const patient = event.data as Patient;
    this.selectedPatientsChange.emit(this.selectedPatients.filter((p) => p.id !== patient.id));
  }

  /**
   * Route to the patient page with the clicked row's patient id.
   *
   * @param {string} id The ID of the patient to route to.
   */
  navigateToPatient(id: string) {
    this.router.navigate([PATH_PATIENTS, PATH_PATIENT_DASHBOARD, this.currentUser.role, id]);
  }

  /**
   * @returns whether the user has the admin role or not.
   */
  get isAdmin(): boolean {
    return this.authService.isCurrentUserAdmin;
  }

  get isPatientListView(): boolean {
    return this.type === 'main';
  }
}
