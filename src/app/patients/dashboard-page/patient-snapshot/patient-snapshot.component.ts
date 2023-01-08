import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { toDataURL } from 'qrcode';
import { saveAs } from 'file-saver';
import { MenuItem } from 'primeng/api';
import { ERROR_PROFILE_PIC_LOADING, QR_CODE_SUFFIX } from 'src/app/global';
import { Patient } from 'src/app/shared/models/patient.model';
import { PATH_PATIENTS, PATH_EDIT_PATIENT } from '../../patients.global';
import { getStorage, getDownloadURL, ref } from 'firebase/storage';
import { PatientDashboardStore } from '../../state/dashboard-page.store';
import { map, takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-patient-snapshot',
  templateUrl: './patient-snapshot.component.html',
  styleUrls: ['./patient-snapshot.component.scss'],
})
export class PatientSnapshotComponent implements OnInit {
  patient: Patient = new Patient();
  profilePicSrc = '';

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

  constructor(private readonly patientStore: PatientDashboardStore, private router: Router) {
    this.patientStore.patient$
      .pipe(
        takeUntil(this.patientStore.destroy$),
        map((patient, index) => ({ patient, index }))
      )
      .subscribe(({ patient, index }) => {
        this.patient = patient;
        // Only load the profile picture on the first non-empty patient emitted
        if (index === 0) {
          this.getProfilePicture();
        }
      });
  }

  ngOnInit(): void {}

  /**
   * Retrieves the patient's profile picture URL from Firebase Storage.
   */
  getProfilePicture() {
    // Get profile picture
    const storage = getStorage();
    getDownloadURL(ref(storage, this.patient.getProfilePicURL()))
      .then((url) => {
        this.profilePicSrc = url;
      })
      .catch((error) => {
        console.error(ERROR_PROFILE_PIC_LOADING, error);
      });
  }

  /**
   * Navigates user to the Edit Patient page.
   */
  navigateToEditPatientPage() {
    this.router.navigate([PATH_PATIENTS, PATH_EDIT_PATIENT, this.patient.id]);
  }

  /**
   * Downloads the current patient's MRN as a QR code image.
   */
  downloadQR() {
    toDataURL(this.patient.getId(), (err, url) => {
      saveAs(url, this.patient.getId() + QR_CODE_SUFFIX);
    });
  }
}
