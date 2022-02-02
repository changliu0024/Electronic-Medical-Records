import { Component, OnInit } from '@angular/core';
import { User } from '../../interface/user.model';
import { Patient } from '../../interface/patient.model';
import { UserService } from 'src/app/services/user.service';
import { PageComponent } from 'src/app/base/page.component';
import { PatientService } from 'src/app/services/patient.service';
import { TableColumn } from 'src/app/interface/table-column.model';
import { Router } from '@angular/router';
import { onAuthStateChanged, getAuth } from 'firebase/auth';
import { ActionName, TableEvent } from 'src/app/interface/table-action.model';

@Component({
  selector: 'app-patient-list',
  templateUrl: './patient-list.component.html',
  styleUrls: ['./patient-list.component.scss']
})
export class PatientListComponent extends PageComponent implements OnInit {

  currentUser = new User();
  patients: Patient[] = []

  // Provider order table configurations
  columns: TableColumn[] = [
    new TableColumn("MRN", "mrn",
      (element: Patient) => element.getId()),
    new TableColumn("Patient Name", "patientName",
    (element: Patient) => element.getLastFirstMiddle())
  ];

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

  goToPatient(event: TableEvent) {
    if(event.action.name == ActionName.Navigate) {
      let patientId = event.data  // id is passed from emr-table
      this.router.navigate(['/patient', patientId]);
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

  getPatients() {
    this.currentUser.patients.forEach((patient) => {
      this.patientService.getPatient(patient.id)
        .subscribe(
          // Success
          (res) => {
            this.addPatient(res);
            if(this.patients.length == this.currentUser.patients.length) {
              this.isLoading = false;
            }
          },
          // Error
          (err) => console.error("Error loading user data!"),
          // Completion Handler
          () => {}
        )
    })
  }

  setCurrentUser(res: any) {
    // Put JSON data into JavaScript object
    Object.assign(this.currentUser, res.data());
    this.currentUser.setId(res.id);
    this.currentUser.toJSObject();

    // Get each patient that the user has
    if(this.currentUser.patients.length > 0) {
      this.getPatients();
    }
    else {
      this.isLoading = false;
    }
  }

  addPatient(res: any) {
    let patient = new Patient();
    Object.assign(patient, res.data());

    this.patients.push(
      new Patient(res.id, patient.firstName, patient.lastName)
    );
  }

}
