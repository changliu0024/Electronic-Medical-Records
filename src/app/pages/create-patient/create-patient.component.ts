import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Patient } from 'src/app/type/patient.type';
import { PatientService } from 'src/app/services/patient.service';
import { FormOption } from 'src/app/type/form-option.type';
import { Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';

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
    id: ['', Validators.required],

    // General info
    generalInfo: this.fb.group({
      codeStatus: ['', Validators.required],
      age: ['', [Validators.required, Validators.min(this.minMeasurement), Validators.max(this.maxAge)]],
      sex: ['', Validators.required],
      weight: ['', [Validators.required, Validators.min(this.minMeasurement), Validators.max(this.maxWeight)]],
      heightFeet: ['', [Validators.required, Validators.min(this.minMeasurement), Validators.max(this.maxFeet)]],
      heightInches: ['', [Validators.required, Validators.min(this.minMeasurement), Validators.max(this.maxInches)]],
      isolation: ['', Validators.required]
    }),

    // Interdisciplinary team
    interdisciplinaryTeam: [''],
    activeMedicalProblems: [''],
    allergies: [''],
  });

  profilePic?: File;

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
              private patientService: PatientService,
              private userService: UserService) { }

  ngOnInit(): void {
  }

  /**
   * @description Generate a random 6-digit number, where the first digit
   * is never 0. Set the ID form control to this value.
   */
  generateMRN() {
    let mrn = Math.floor(1000000000 + Math.random() * 9000000000);
    this.idFormControl.setValue(mrn);
  }

  onFileChange(event: any) {
    // Display image below upload area
    let image = document.getElementById('img') as HTMLImageElement;
    if(image) {
      image.src = URL.createObjectURL(event.target.files[0]);
    }

    // Convert image to File
    this.profilePic = event.target.files[0];
  }

  createPatient(): void {
    // Format form as Patient object
    let newPatient = new Patient();

    // Change height in feet to height in inches, store only inches in patient
    let heightInches = (this.heightFeetFormControl.value * 12) + this.heightInchesFormControl.value;
    (this.newPatientForm.get('generalInfo') as FormGroup).removeControl('heightFeet');

    Object.assign(newPatient, this.newPatientForm.value);
    newPatient.setHeight(heightInches);

    // Send formatted patient to PatientService
    this.patientService.createPatient(newPatient, this.profilePic);

    // Reset form
    this.newPatientForm.reset();
    // TODO: reset image div

    // Add patient to user's patient list
    

    // Navigate to newly-created patient dashboard
    this.router.navigate(['/patient', newPatient.id]);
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

  get idFormControl(): FormControl {
    return this.newPatientForm.controls.id as FormControl;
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

  get isolationFormControl(): FormControl {
    return this.newPatientForm.get('generalInfo.isolation') as FormControl;
  }

}
