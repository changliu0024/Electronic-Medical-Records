import { Component, OnInit } from '@angular/core';
import { User } from '../interface/user.model';
import { Patient } from '../interface/patient.model';
import { GeneralInfo } from '../interface/general-info.model';
import { PatientService } from '../services/patient.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  displayedColumns = ["id", "pname", "actions"]

  user = new User("uniqueID", "Harry", "Potter", "admin");

  patients: Patient[] = [
    new Patient(false, "1", "Ron", "Weasly"),
    new Patient(false, "2", "Hermione", "Granger")
  ]

  constructor(private patientService: PatientService) { }

  ngOnInit(): void {
  }

  addPatient() {
    let generalInfo = new GeneralInfo();
    
    let patient = new Patient(
      true, "jfasdfadjdfas;", "Mark", "Townsend", "Natasha", Date(),
      generalInfo, [], [], []
    )

    this.patientService.createPatient(patient)
  }

}
