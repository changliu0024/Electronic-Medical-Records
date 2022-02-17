import { Component, OnInit } from '@angular/core';
import { Patient } from '../../type/patient.type';
import { PatientService } from '../../services/patient.service';
import { Update } from 'src/app/type/update.type';
import { PageComponent } from 'src/app/shared/page.component';
import { ActivatedRoute } from '@angular/router';
import { getStorage, ref, getDownloadURL } from "firebase/storage";

import {
  trigger,
  state,
  style,
  animate,
  transition,
} from '@angular/animations';


@Component({
  selector: 'app-patient-dashboard',
  templateUrl: './patient-dashboard.component.html',
  styleUrls: ['./patient-dashboard.component.scss'],
  animations: [
    trigger('openCloseSnapshot', [
      state('open', style({ transform: 'translateX(0)' })),
      transition(':enter', [
        style({ transform: 'translateX(-100%)' }),
        animate('1s ease-in-out')
      ]),
      transition(':leave', [
        animate('1s ease-in-out', style({ transform: 'translateX(-100%)' }))
      ])
    ])
  ]
})
export class PatientDashboardComponent extends PageComponent implements OnInit {

  currentPatient = new Patient();
  patientId = "";

  // Styles for the snapshot (general info) container
  isSnapshotOpen = true;
  snapshotStyle = "snapshot-open";

  constructor(private route: ActivatedRoute,
              private patientService: PatientService) { 
    super()
  }

  ngOnInit(): void {
    super.ngOnInit();

    // Get id from the router URL, set from PatientList component
    let pId = this.route.snapshot.paramMap.get('id');
    // TODO: change default patient or make "patient not loaded" page
    this.patientId = pId ? pId : "mqJfmaNgmmHaylUmhRAI"

    this.getCurrentPatient(this.patientId);
  }

  getCurrentPatient(patientId: string) {
    this.patientService.getPatient(patientId)
      .subscribe(
        // Success
        (res) => {
          this.setCurrentPatient(res);
          this.isLoading = false;
        },
        // Error
        (err) => console.error("Error loading patient data!"),
        // Completion Handler
        () => console.log("Patient loaded successfully!")
      );
  }

  setCurrentPatient(res: any) {
    // Convert Patient to JS object
    Object.assign(this.currentPatient, res.data());
    this.currentPatient.setId(res.id);
    this.currentPatient.toJSObject();

    // Get profile picture
    const storage = getStorage();
    getDownloadURL(ref(storage, this.currentPatient.getProfilePicURL()))
      .then((url) => {
        // This can be downloaded directly:
        const xhr = new XMLHttpRequest();
        xhr.responseType = 'blob';
        xhr.onload = (event) => {
          const blob = xhr.response;
        };
        xhr.open('GET', url);
        xhr.send();

        console.log(url)
      })
      .catch((error) => {
        console.error("Error in loading profile picture:", error);
      });





    console.log(this.currentPatient);
  }

  // Assumes update is pre-formatted for Firebase
  updateCurrentPatient(update: Update) {
    this.patientService.setPatient(this.patientId, {[update.field]: update.data});
  }

  toggleSnapshot() {
    this.isSnapshotOpen = !this.isSnapshotOpen;
  }
}
