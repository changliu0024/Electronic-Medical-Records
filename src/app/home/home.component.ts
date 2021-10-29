import { Component, OnInit } from '@angular/core';
import { Patient } from '../interface/patient.model';
import { PatientService } from '../services/patient.service';

import { AngularFirestore } from '@angular/fire/compat/firestore';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  constructor(private patientService: PatientService,
              private db: AngularFirestore) { }

  currentPatient: any;

  // Patient general info
  firstName = "Nancy";
  lastName = "Klein";
  middleName = "Nathan";
  codeStatus = "FULL";
  age = 67;
  gender = "Female";
  weight = 198;
  heightFeet = 5;
  heightInches = 4;
  interdiscTeamMembers = [
    {title: "Physician", name: "Anthoy Ruck", status: "M.D."},
    {title: "Endocrinology", name: "Lisa Stark", status: ""},
    {title: "Nephrology", name: "Allyson Zoom", status: ""},
    {title: "Endocrinology", name: "Hospital Staff", status: ""},
  ];
  allergies = [
    "PCN (Hives)",
    "Grass",
    "Cats"
  ];
  medProbs = [
    "Acute Kidney Injury",
    "Urinary Tract Infection"
  ];

  ngOnInit(): void {
    this.getPatientInfo();
  }

  getPatientInfo = () => {
    this.db
      .collection("patients")
      .get()
      .subscribe(
        (ss) => {
          ss.docs.forEach((doc) => {
            this.currentPatient = doc.data();
          })
        },
        err => console.error("Error loading patient data!"),
        () => {
          this.firstName = this.currentPatient.firstName;
          this.lastName = this.currentPatient.lastName;
          console.log(this.currentPatient)
        }
      )

    // this.patientService
    //   .getPatientInfo()
    //   .subscribe(
    //     // Success
    //     res => (this.currentPatient = res),
    //     // Error
    //     err => console.error("Error loading patient data!"),
    //     // Completion Handler
    //     () => {
    //       this.firstName = this.currentPatient.firstName;
    //       console.log(this.currentPatient)
    //     }
    //   );
  }
}