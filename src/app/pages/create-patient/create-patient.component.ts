import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { Patient } from 'src/app/interface/patient.model';
import { PatientService } from 'src/app/services/patient.service';
import { Timestamp } from '@firebase/firestore';
import { FormOption } from 'src/app/interface/form-option.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-patient',
  templateUrl: './create-patient.component.html',
  styleUrls: ['./create-patient.component.scss']
})
export class CreatePatientComponent implements OnInit {

  minMeasurement: number = 0;
  maxAge: number = 130;
  maxWeight: number = 600;
  maxFeet: number = 10;
  maxInches: number = 11;

  newPatientForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    middleName: [''],
    mrn: ['', Validators.required],

    // General info
    generalInfo: this.fb.group({
      codeStatus: ['', Validators.required],
      age: ['', [Validators.required, Validators.min(this.minMeasurement), Validators.max(this.maxAge)]],
      sex: ['', Validators.required],
      weight: ['', [Validators.required, Validators.min(this.minMeasurement), Validators.max(this.maxWeight)]],
      heightFeet: ['', [Validators.required, Validators.min(this.minMeasurement), Validators.max(this.maxFeet)]],
      heightInches: ['', [Validators.required, Validators.min(this.minMeasurement), Validators.max(this.maxInches)]],
    }),

    // Interdisciplinary team
    interdisciplinaryTeam: [''],
    activeMedicalProblems: [''],
    allergies: [''],
  
    // Profile picture
    // profilePic: ['']
  })

  codeStatusOptions = [
    new FormOption("full", "Full"),
    new FormOption("limited", "Limited"),
    new FormOption("dnr", "DNR"),
    new FormOption("comfort", "Comfort Care")
  ]

  sexOptions = [
    new FormOption("female", "Female"),
    new FormOption("male", "Male")
  ];

  constructor(private router: Router,
              private fb: FormBuilder, 
              private patientService: PatientService) { }

  ngOnInit(): void {
  }

  createPatient(): void {
    // Format form as Patient object
    let newPatient = new Patient();
    Object.assign(newPatient, this.newPatientForm.value);

    // Send formatted patient to PatientService
    this.patientService.createPatient(newPatient);

    // Reset form
    this.newPatientForm.reset();

    // Navigate to newly-created patient dashboard
    // this.router.navigate(['/patient', patientId]);
  }

  get firstNameFormControl(): FormControl {
    return this.newPatientForm.controls.firstName as FormControl;
  }

  get middleNameFormControl(): FormControl {
    return this.newPatientForm.controls.middleName as FormControl;
  }

  get lastNameFormControl(): FormControl {
    return this.newPatientForm.controls.lastName as FormControl;
  }

  get mrnFormControl(): FormControl {
    return this.newPatientForm.controls.mrn as FormControl;
  }

  get codeStatusFormControl(): FormControl {
    return this.newPatientForm.get('generalInfo.codeStatus') as FormControl;
  }

  get ageFormControl(): FormControl {
    return this.newPatientForm.get('generalInfo.age') as FormControl;
  }

  get sexFormControl(): FormControl {
    return this.newPatientForm.get('generalInfo.sex') as FormControl;
  }

  get weightFormControl(): FormControl {
    return this.newPatientForm.get('generalInfo.weight') as FormControl;
  }

  get heightFeetFormControl(): FormControl {
    return this.newPatientForm.get('generalInfo.heightFeet') as FormControl;
  }

  get heightInchesFormControl(): FormControl {
    return this.newPatientForm.get('generalInfo.heightInches') as FormControl;
  }

}
