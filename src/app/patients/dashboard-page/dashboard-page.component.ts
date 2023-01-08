import { Component, OnInit, ViewChild } from '@angular/core';
import { Patient } from '../../shared/models/patient.model';
import { PageComponent } from 'src/app/shared/page.component';
import { ActivatedRoute, Router } from '@angular/router';
import { MarTabComponent } from 'src/app/patients/dashboard-page/mar-tab/mar-tab.component';
import {
  COLLECTION_PATIENTS,
  COLLECTION_STUDENT_PATIENTS,
  ERROR,
  ROLE_ADMIN,
  ROLE_STUDENT,
} from 'src/app/global';
import { combineLatest, Subscription } from 'rxjs';
import { MenuItem } from 'primeng/api';
import { ProviderOrder } from 'src/app/shared/models/provider-order.model';
import { PatientDashboardStore } from '../state/dashboard-page.store';
import { map, skip, takeUntil } from 'rxjs/operators';
import { PATH_ID_PARAM, PATH_PATIENTS, PATH_ROLE_PARAM } from '../patients.global';
import { Store } from '@ngrx/store';
import { ToastService } from 'src/app/shared/services/toast.service';
import { PATH_STUDENTS } from 'src/app/students/students.global';
import { selectStudent } from 'src/app/state/admin/admin.selector';
import { setStudent } from 'src/app/state/admin/admin.actions';

@Component({
  selector: 'app-dashboard-page',
  templateUrl: './dashboard-page.component.html',
  styleUrls: ['./dashboard-page.component.scss'],
  providers: [PatientDashboardStore],
})
export class PatientDashboardComponent extends PageComponent implements OnInit {
  breadcrumbItems: MenuItem[] = [];

  // Stores current patient information
  currentPatient = new Patient();
  parentPath: string = '';
  patientId: string | null = '';
  role: string | null = '';
  profilePicSrc = '';
  providerOrders: ProviderOrder[] = [];

  patientSub?: Subscription;

  // Needed to repaint the MAR scheduler so that it loads correctly on the first open
  // and reloads each time thereafter
  @ViewChild(MarTabComponent, { static: false }) mar!: MarTabComponent;

  constructor(
    public store: Store,
    private router: Router,
    private route: ActivatedRoute,
    private readonly patientStore: PatientDashboardStore,
    private toastService: ToastService
  ) {
    super(store);
    this.processRoute();

    combineLatest([this.patientStore.patient$, store.select(selectStudent)])
      .pipe(
        takeUntil(this.patientStore.destroy$),
        skip(1), // Skip the first patient emitted, since it is empty
        map((res) => ({ patient: res[0], student: res[1] }))
      )
      .subscribe(
        ({ patient, student }) => {
          this.currentPatient = patient;
          this.breadcrumbItems =
            this.parentPath === PATH_PATIENTS
              ? [{ label: 'Patient List', routerLink: `/${PATH_PATIENTS}` }]
              : [
                  {
                    label: `View Students - ${student?.firstNameLastName}`,
                    routerLink: `/${PATH_STUDENTS}`,
                  },
                ];

          this.breadcrumbItems = [
            ...this.breadcrumbItems,
            { label: `View Patient - ${this.currentPatient.getNameFirstMiddleLast()}` },
          ];
          this.stopLoading();
        },
        (error) => {
          this.toastService.clearAndAddOne({
            severity: ERROR,
            summary: 'Error',
            detail: `Unable to load patient: ${error}`,
            sticky: true,
          });
        }
      );
  }

  ngOnInit(): void {
    super.ngOnInit();
  }

  private processRoute() {
    // Get the top-level route (either 'patients' or 'students')
    const topPath = this.route.parent?.snapshot.url[0].path;
    let col;

    // ID parameter will be the same for both types
    this.patientId = this.route.snapshot.paramMap.get(PATH_ID_PARAM);

    if (topPath) {
      this.parentPath = topPath;
      switch (this.parentPath) {
        case PATH_PATIENTS: {
          // Get id from the router URL, set from PatientList component
          this.role = this.route.snapshot.paramMap.get(PATH_ROLE_PARAM);
          col = this.role === ROLE_ADMIN ? COLLECTION_PATIENTS : COLLECTION_STUDENT_PATIENTS;
          break;
        }
        case PATH_STUDENTS: {
          this.role = 'admin';
          col = 'studentPatients';
          if (this.patientId) {
            this.store.dispatch(setStudent({ studentId: this.patientId.split('-')[0] }));
          }
          break;
        }
        default:
          this.role = 'student';
          col = 'studentPatients';
      }

      if (!this.patientId || !this.isRoleValid) {
        this.toastService.clearAndAddOne({
          severity: ERROR,
          summary: 'Error',
          detail: `Unable to load patient data!`,
        });
      } else {
        this.patientStore.getPatient({
          patientId: this.patientId,
          collection: col,
        });
      }
    }
  }

  get isPatientIdValid(): boolean {
    return this.patientId !== undefined && this.role !== null;
  }

  get isRoleValid(): boolean {
    return (
      this.role !== undefined &&
      this.role !== null &&
      (this.role === ROLE_ADMIN || this.role === ROLE_STUDENT)
    );
  }
}
