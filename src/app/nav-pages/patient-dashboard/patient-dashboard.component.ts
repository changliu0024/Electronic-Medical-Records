import { Component, OnInit } from '@angular/core';
import { Patient } from '../../interface/patient.model';
import { PatientService } from '../../services/patient.service';
import { Update } from 'src/app/services/update';
import { PageComponent } from 'src/app/base/page.component';

import { ActivatedRoute } from '@angular/router';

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
  collection = "";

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
    let col = this.route.snapshot.paramMap.get('collection')
    // TODO: change default patient or make "patient not loaded" page
    this.patientId = pId ? pId : "mqJfmaNgmmHaylUmhRAI"
    this.collection = col ? col : "patients"

    this.getCurrentPatient(this.patientId, this.collection);
  }

  getCurrentPatient(patientId: string, collection: string) {
    this.patientService.getPatient(patientId, collection)
      .subscribe(
        // Success
        (res) => {
          this.setCurrentPatient(res);
          console.log(res);
          this.isLoading = false;
        },
        // Error
        (err) => console.error("Error loading patient data!"),
        // Completion Handler
        () => console.log("Patient loaded successfully!")
      );
  }

  setCurrentPatient(res: any) {
    Object.assign(this.currentPatient, res.data());
    this.currentPatient.setId(res.id);
    this.currentPatient.toJSObject();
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
