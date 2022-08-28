import { Component, OnInit, ViewChild } from '@angular/core';
import { Patient } from '../../types/patient.type';
import { PatientService } from '../../services/patient.service';
import { Update } from 'src/app/types/update.type';
import { PageComponent } from 'src/app/shared/page.component';
import { ActivatedRoute, Router } from '@angular/router';
import { getStorage, ref, getDownloadURL } from 'firebase/storage';
import * as QRCode from 'qrcode';
import { saveAs } from 'file-saver';
import { MarTabComponent } from 'src/app/tabs/mar-tab/mar-tab.component';
import { ERROR, ERROR_PROFILE_PIC_LOADING, QR_CODE_SUFFIX, SUCCESS } from 'src/app/global';
import { Subscription } from 'rxjs';
import { MenuItem } from 'primeng/api';
import { ToastService } from 'src/app/services/toast.service';
import { AuthService } from 'src/app/services/auth.service';
import { ProviderOrder } from 'src/app/types/provider-order.type';
import { PatientDashboardStore } from './state/patient-dashboard.store';
import { map, skip, takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-patient-dashboard',
  templateUrl: './patient-dashboard.component.html',
  styleUrls: ['./patient-dashboard.component.scss'],
  providers: [PatientDashboardStore],
})
export class PatientDashboardComponent extends PageComponent implements OnInit {
  // Stores current patient information
  currentPatient = new Patient();
  patientId = '';
  collection = '';
  profilePicSrc = '';
  providerOrders: ProviderOrder[] = [];

  patientSub?: Subscription;

  menuItems: MenuItem[] = [
    { label: 'Edit Patient Info', icon: 'pi pi-pencil', command: () => this.navigateToEditPatientPage() },
    { label: 'Download QR Code', icon: 'pi pi-qrcode', command: () => this.downloadQR() },
  ];

  tabsUrls = ['patient-charting', 'vital-signs', 'provider-charts', 'mar'];

  // Needed to repaint the MAR scheduler so that it loads correctly on the first open
  // and reloads each time thereafter
  @ViewChild(MarTabComponent, { static: false }) mar!: MarTabComponent;

  constructor(
    authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private readonly patientStore: PatientDashboardStore,
    private patientService: PatientService,
    private toastService: ToastService
  ) {
    super(authService);
    this.patientSub = patientStore.patient$
      .pipe(
        takeUntil(patientStore.destroy$),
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
  }

  ngOnInit(): void {
    super.ngOnInit();

    // Get id from the router URL, set from PatientList component
    let pId = this.route.snapshot.paramMap.get('id');
    let col = this.route.snapshot.paramMap.get('collection');

    // TODO: change default patient or make "patient not loaded" page
    if (!pId || !col) {
      this.router.navigate(['/page-not-found']);
    } else {
      this.patientId = pId;
      this.collection = col;
      this.patientStore.getPatient({ patientId: pId, collection: col });
    }
  }

  /**
   * Unsubscribes from the patientSub subscription.
   */
  ngOnDestroy(): void {
    super.ngOnDestroy();
  }

  getProfilePicture() {
    console.log(this.currentPatient);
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
   *
   * @param update Update passed upwards by one of the child tab components.
   *  Calls the PatientService to update the specified field of the
   * current patient. Assumes update is pre-formatted for Firebase.
   */
  updateCurrentPatient(update: Update) {
    this.patientService
      .setPatient(this.patientId, { [update.field]: update.data }, this.collection)
      .catch((err) => {
        this.toastService.clear();
        this.toastService.addOne({
          severity: ERROR,
          summary: 'Error',
          detail: `Failed to update patient ${update.field}: ${err}`,
          life: 3000,
        });
      })
      .finally(() => {
        this.toastService.clear();
        this.toastService.addOne({
          severity: SUCCESS,
          summary: 'Success',
          detail: `${update.field} updated!`,
          life: 2000,
        });
      });
  }

  /**
   * tabClick
   *
   * @param event event containing the index of the tab clicked
   *
   * Runs whenever the user clicks the MAR tab; repaints the scheduler
   * in the MAR so that it loads normally. Without this, appointments do
   * not load on first opening the MAR.
   */
  onTabChange(event: any) {
    //   if (event.index === 3) {
    //     this.mar.refresh();
    //   }
  }

  /**
   * Navigates user to the Edit Patient page.
   */
  navigateToEditPatientPage() {
    this.router.navigate(['edit-patient', this.currentPatient.id]);
  }

  /**
   *  Downloads the current patient's MRN as a QR code image.
   */
  downloadQR() {
    QRCode.toDataURL(this.currentPatient.getId(), (err, url) => {
      saveAs(url, this.currentPatient.getId() + QR_CODE_SUFFIX);
    });
  }
}
