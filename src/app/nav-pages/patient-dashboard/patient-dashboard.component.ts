import { Component, OnInit } from '@angular/core';
import { Patient } from '../../interface/patient.model';
import { PatientService } from '../../services/patient.service';
import { Update } from 'src/app/services/update';
import { PageComponent } from 'src/app/base/page.component';

import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-patient-dashboard',
  templateUrl: './patient-dashboard.component.html',
  styleUrls: ['./patient-dashboard.component.scss']
})
export class PatientDashboardComponent extends PageComponent implements OnInit {

  currentPatient = new Patient();

  constructor(private route: ActivatedRoute,
              private patientService: PatientService) { 
    super()
  }

  ngOnInit(): void {
    super.ngOnInit();

    // Get id from the router URL, set from PatientList component
    let patientId = this.route.snapshot.paramMap.get('id');
    // TODO: change default patient or make "patient not loaded" page
    patientId = patientId ? patientId : "mqJfmaNgmmHaylUmhRAI"
    
    this.getCurrentPatient(patientId);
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
    Object.assign(this.currentPatient, res.data());
    this.currentPatient.setId(res.id);
    this.currentPatient.toJSObject();
  }

  // Assumes update is pre-formatted for Firebase
  updateCurrentPatient(update: Update) {
    // TODO: replace id with variable
    this.patientService.setPatient("mqJfmaNgmmHaylUmhRAI", {[update.field]: update.data});
  }
}
