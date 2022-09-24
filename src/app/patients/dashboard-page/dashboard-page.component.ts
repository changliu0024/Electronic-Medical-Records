import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Patient } from '../../shared/models/patient.model';
import { PageComponent } from 'src/app/shared/page.component';
import { ActivatedRoute, Router } from '@angular/router';
import { getStorage, ref, getDownloadURL } from 'firebase/storage';
import * as QRCode from 'qrcode';
import { saveAs } from 'file-saver';
import { MarTabComponent } from 'src/app/patients/mar/mar-tab/mar-tab.component';
import {
  COLLECTION_PATIENTS,
  COLLECTION_STUDENT_PATIENTS,
  ERROR_PROFILE_PIC_LOADING,
  PATH_PAGE_NOT_FOUND,
  QR_CODE_SUFFIX,
  ROLE_ADMIN,
  ROLE_STUDENT,
} from 'src/app/global';
import { Subscription } from 'rxjs';
import { MenuItem } from 'primeng/api';
import { AuthService } from 'src/app/shared/services/auth.service';
import { ProviderOrder } from 'src/app/shared/models/provider-order.model';
import { PatientDashboardStore } from '../state/dashboard-page.store';
import { map, skip, takeUntil } from 'rxjs/operators';
import {
  PATH_EDIT_PATIENT,
  PATH_ID_PARAM,
  PATH_PATIENTS,
  PATH_ROLE_PARAM,
} from '../patients.global';

@Component({
  selector: 'app-dashboard-page',
  templateUrl: './dashboard-page.component.html',
  styleUrls: ['./dashboard-page.component.scss'],
  providers: [PatientDashboardStore],
})
export class PatientDashboardComponent extends PageComponent implements OnInit, OnDestroy {
  // Stores current patient information
  currentPatient = new Patient();
  patientId: string | null = '';
  role: string | null = '';
  profilePicSrc = '';
  providerOrders: ProviderOrder[] = [];

  patientSub?: Subscription;

  menuItems: MenuItem[] = [
    {
      label: 'Edit Patient Info',
      icon: 'pi pi-pencil',
      command: () => this.navigateToEditPatientPage(),
    },
    {
      label: 'Download QR Code',
      icon: 'pi pi-qrcode',
      command: () => this.downloadQR(),
    },
  ];

  // Needed to repaint the MAR scheduler so that it loads correctly on the first open
  // and reloads each time thereafter
  @ViewChild(MarTabComponent, { static: false }) mar!: MarTabComponent;

  constructor(
    authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private readonly patientStore: PatientDashboardStore
  ) {
    super(authService);
  }

  ngOnInit(): void {
    super.ngOnInit();

    this.patientSub = this.patientStore.patient$
      .pipe(
        takeUntil(this.patientStore.destroy$),
        // Skip the first patient emitted, since it is empty
        skip(1),
        map((patient, index) => [patient, index])
      )
      .subscribe((res) => {
        const patient = res[0] as Patient;
        const index = res[1] as number;

        this.currentPatient = patient;

        // Only load the profile picture on the first non-empty patient emitted
        if (index === 0) {
          this.getProfilePicture();
        }
      });

    // Get id from the router URL, set from PatientList component
    this.patientId = this.route.snapshot.paramMap.get(PATH_ID_PARAM);
    this.role = this.route.snapshot.paramMap.get(PATH_ROLE_PARAM);
    let col = this.role === ROLE_ADMIN ? COLLECTION_PATIENTS : COLLECTION_STUDENT_PATIENTS;

    // TODO: make "patient not loaded" page
    if (!this.patientId || !this.isRoleValid) {
      this.router.navigate([PATH_PAGE_NOT_FOUND]);
    } else {
      this.patientStore.getPatient({
        patientId: this.patientId,
        collection: col,
      });
    }
  }

  /**
   * Unsubscribes from the patientSub subscription.
   */
  ngOnDestroy(): void {
    super.ngOnDestroy();
  }

  getProfilePicture() {
    // Get profile picture
    const storage = getStorage();
    getDownloadURL(ref(storage, this.currentPatient.getProfilePicURL()))
      .then((url) => {
        this.profilePicSrc = url;
        this.stopLoading();
      })
      .catch((error) => {
        console.error(ERROR_PROFILE_PIC_LOADING, error);
      });
  }

  /**
   * Navigates user to the Edit Patient page.
   */
  navigateToEditPatientPage() {
    this.router.navigate([PATH_PATIENTS, PATH_EDIT_PATIENT, this.currentPatient.id]);
  }

  /**
   *  Downloads the current patient's MRN as a QR code image.
   */
  downloadQR() {
    QRCode.toDataURL(this.currentPatient.getId(), (err, url) => {
      saveAs(url, this.currentPatient.getId() + QR_CODE_SUFFIX);
    });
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
