import { Component, OnInit } from '@angular/core';
import { Patient } from '../../interface/patient.model';
import { PatientService } from '../../services/patient.service';
import { Update } from 'src/app/services/update';
import { PageComponent } from 'src/app/base/page.component';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent extends PageComponent implements OnInit {

  currentPatient = new Patient();

  constructor(private patientService: PatientService) { 
    super()
  }

  ngOnInit(): void {
    super.ngOnInit();
    this.getCurrentPatient();
  }

  getCurrentPatient() {
    // TODO: replace id with variable
    this.patientService.getPatient("mqJfmaNgmmHaylUmhRAI")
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