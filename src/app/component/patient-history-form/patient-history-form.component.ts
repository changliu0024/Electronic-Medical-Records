import { Component, OnInit } from '@angular/core';

// code below from patient-dashboard.component.ts
import { Patient } from '../../type/patient.type';
import { PatientService } from '../../services/patient.service';
import { ActivatedRoute } from '@angular/router';
import { PageComponent } from 'src/app/shared/page.component';
import { Update } from 'src/app/type/update.type';


@Component({
  selector: 'app-patient-history-form',
  templateUrl: './patient-history-form.component.html',
  styleUrls: ['./patient-history-form.component.scss']
})
export class PatientHistoryFormComponent extends PageComponent implements OnInit {
  panelOpenState = false;
  current_visit = ["Mother/Patient", "I partied too much",
"I was at a party and then I woke up here", "NKDA", "Not significant"]
  med_history = ["None", "None", "--", "College Student", "None", "None", "--", "None"]
  body_sys = ["Denies any reddened or open areas on skin.",
  "Denies chest pain, discomfort, palpitations. Denies edema or leg pain.",
  "Denies any decrease in appetite, nausea, or vomiting. Denies problems with bowel movements.",
  "Denies any joint pain with movement.",
  "Denies any reddened or open areas on skin.",
  "Denies problems with genitalia.",
  "Complains of headache of LOP 10/10 and \"ringing in her ears\". Denies nasal passages feeling stuffy. Denies any recent change in vision or hearing.",
  "Denies difficulty breathing.",
  "Denies any difficulty urinating.",
  "Complains of headache. States last memory was about midnight last evening when she started playing a drinking game using shots of 190-proof alcohol, and patient recalls drinking 5 shots of the alcohol in a very short time frame, but cannot remember anything after that.",
  "Denies history of diabetes or elevated blood glucose. Denies temperature regulation problems.",
  "Denies tender or swollen lymph nodes."

]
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
    this.isLoading = false;
  }

  // Assumes update is pre-formatted for Firebase
  updateCurrentPatient(update: Update) {
    this.patientService.setPatient(this.patientId, {[update.field]: update.data});
  }

  toggleSnapshot() {
    this.isSnapshotOpen = !this.isSnapshotOpen;
  }

}
