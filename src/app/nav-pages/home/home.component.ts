import { Component, OnInit } from '@angular/core';
import { Patient } from '../../interface/patient.model';
import { PatientService } from '../../services/patient.service';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';

import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Update } from 'src/app/services/update';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  // Loading indicator values
  isLoading = false;
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;

  currentPatient = new Patient();

  constructor(private patientService: PatientService) { }

  ngOnInit(): void {
    this.isLoading = true;
    this.getCurrentPatient();
  }

  getCurrentPatient() {
    // TODO: replace id with variable
    this.patientService.getPatient("mqJfmaNgmmHaylUmhRAI")
      .subscribe(
        // Success
        (res) => this.setCurrentPatient(res.data()),
        // Error
        (err) => console.error("Error loading patient data!"),
        // Completion Handler
        () => this.isLoading = false
      );
  }

  setCurrentPatient(res: any) {
    Object.assign(this.currentPatient, res);
    this.currentPatient.toJSObject();
    console.log(this.currentPatient)
  }

  // Assumes update is pre-formatted for Firebase
  updateCurrentPatient(update: Update) {
    // TODO: replace id with variable
    this.patientService.setPatient("mqJfmaNgmmHaylUmhRAI", {[update.field]: update.data});
  }
}