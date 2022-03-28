import { Component, OnInit } from '@angular/core';
import { User } from '../../type/user.type';
import { Patient } from 'src/app/type/patient.type';
import { UserService } from 'src/app/services/user.service';
import { PageComponent } from 'src/app/shared/page.component';
import { PatientService } from 'src/app/services/patient.service';
import { TableColumn } from 'src/app/type/table-column.type';
import { Router } from '@angular/router';
import { onAuthStateChanged, getAuth } from 'firebase/auth';
import { ActionName, TableEvent } from 'src/app/type/table-action.enum';


@Component({
  selector: 'app-patient-list',
  templateUrl: './patient-list.component.html',
  styleUrls: ['./patient-list.component.scss']
})
export class PatientListComponent extends PageComponent implements OnInit {

  histAndPhysFileName = ''; // for uploading History and Physical files

  currentUser = new User();
  patients: Patient[] = [];
  students: User[] = [];
  
  // Variable used for accepting return value from modal
  selectedPatient: string = "";

  // Patient table configurations
  public patientColumns: TableColumn[] = [
    new TableColumn("MRN", "mrn",
      (element: Patient) => element.getId()),
    new TableColumn("Patient Name", "patientName",
    (element: Patient) => element.getLastFirstMiddleName())
  ];

  // Used for importing users
  importedStudents: string[] = [];
  importErrors: string[] = [];

  constructor(private router: Router,
              private userService: UserService, 
              private patientService: PatientService) { 
    super();
  }

  ngOnInit(): void {
    super.ngOnInit();
    onAuthStateChanged(getAuth(), (user) => {
      // User login
      if (user) {
        this.getCurrentUser(user.uid)
      }

      // Guest login
      else {
        this.getCurrentUser("lNKFBDVYH5ZToKW93hviSiNFkOt2")   // TODO: remove id
      }
    })
  }

  // For accessing template patient data
  goToPatient(event: TableEvent) {
    if(event.action.name == ActionName.Navigate) {
      let patientId = event.data  // id is passed from emr-table
      this.router.navigate(['/patient', "patients", patientId]);
    }
    else{
      console.error("Error in navigating to patient: event is not category 'Navigate")
    }
  }

  getCurrentUser(uid: string) {
    this.userService.getUser(uid)
      .subscribe(
        // Success
        (res) => {
          this.setCurrentUser(res);
        },
        // Error
        (err) => console.error("Error loading user data!"),
        // Completion Handler
        () => console.log("User loaded successfully!")
      );
  }

  setCurrentUser(res: any) {
    // Put JSON data into JavaScript object
    Object.assign(this.currentUser, res.data());
    this.currentUser.setId(res.id);

    // Get each patient that the user has
    if(this.currentUser.patientIds.length > 0) {
      this.getPatients();
    }
    else {
      this.isLoading = false;
    }
  }

  getPatients() {
    this.currentUser.patientIds.forEach((id) => {
      this.patientService.getPatient(id, "patients")
        .subscribe(
          (action) => {
            let patient = new Patient();
            let obj = { id: action.payload.id, ...action.payload.data() as object };
            Object.assign(patient, obj)
            this.patients.push(patient);

            if(this.patients.length == this.currentUser.patientIds.length) {
              this.stopLoading();
            }
          },
          (err) => console.error("Error loading patient data!"),
        )
    })
  }

  addPatient(res: any) {
    let patient = new Patient();
    Object.assign(patient, res.data());
    patient.setId(res.id)

    this.patients.push(
      patient
    );
  }
}
