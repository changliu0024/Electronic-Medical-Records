import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Patient } from 'src/app/interface/patient.model';
import { PatientService } from 'src/app/services/patient.service';
import { Timestamp } from '@firebase/firestore';

@Component({
  selector: 'app-create-patient',
  templateUrl: './create-patient.component.html',
  styleUrls: ['./create-patient.component.scss']
})
export class CreatePatientComponent implements OnInit {

  newPatientForm = this.fb.group({
    firstName: [''],
    lastName: [''],
    middleName: [''],
    isVisibleToStudents: [''],

    // General info
    generalInfo: this.fb.group({
      codeStatus: [''],
      dateOfBirth: [''],
      // need to change "gender" to "sex"
      gender: [''],
      weight: [''],
      heightFeet: [''],
      heightInches: [''],
      dateOfDeath: [''],
    }),

    // Interdisciplinary team
    interdisciplinaryTeam: [''],
    activeMedicalProblems: [''],
    allergies: [''],
  
    // Provider orders
    providerOrders: [''],
  })

  constructor(private fb: FormBuilder, 
              private patientService: PatientService) { }

  ngOnInit(): void {
  }

  createPatient(): void {
    // Format form as Patient object
    let newPatient = new Patient();
    Object.assign(newPatient, this.newPatientForm.value);

    // Set date created to current date/time
    newPatient.dateCreated = Timestamp.fromDate(new Date())

    // Send formatted patient to PatientService
    this.patientService.createPatient(newPatient);

    // Reset form
    this.newPatientForm.reset();
  }

}
