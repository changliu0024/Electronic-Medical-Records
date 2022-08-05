import { Component, Input, OnInit } from '@angular/core';
import { Validators, UntypedFormBuilder, UntypedFormGroup, UntypedFormArray, UntypedFormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { Timestamp } from 'firebase/firestore';
import { map } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import { uniqueEntryValidator } from 'src/app/directives/unique-entry.directive';
import { FEMALE, MALE } from 'src/app/global';
import { PatientService } from 'src/app/services/patient.service';
import { UserService } from 'src/app/services/user.service';
import { FormOption } from 'src/app/types/form-option.type';
import { Patient } from 'src/app/types/patient.type';

@Component({
  selector: 'app-patient-form',
  templateUrl: './patient-form.component.html',
  styleUrls: ['./patient-form.component.scss']
})
export class PatientFormComponent implements OnInit {

  @Input() prefill: boolean = false;

  // Limits for certain inputs

  /**
   * The minimum number that can be input into any numerical FormControl.
   */
   minMeasurement: number = 0;

   /**
    * The maximum age that can be input in the age FormControl.
    */
   maxAge: number = 130;
 
   /**
    * The maximum number of kilograms that can be input in the weight FormControl.
    */
   maxWeight: number = 300;
 
   /**
    * The maximum number of feet that can be input in the heightFeet FormControl.
    */
   maxFeet: number = 10;
 
   /**
    * The maximum number of inches that can be input in the heightInches FormControl.
    */
   maxInches: number = 11;
 
   /**
    * The form containing all controls.
    */
   newPatientForm = this.fb.group({
     firstName: ['', Validators.required],
     lastName: ['', Validators.required],
     middleName: [''],
     id: ['', Validators.required],  // also used for MRN
 
     // General info
     generalInfo: this.fb.group({
       codeStatus: ['', Validators.required],
       dob: ['', [Validators.required]],
       age: ['', [Validators.required, Validators.min(this.minMeasurement), Validators.max(this.maxAge)]],
       sex: ['', Validators.required],
       weight: ['', [Validators.required, Validators.min(this.minMeasurement), Validators.max(this.maxWeight)]],
       heightFeet: ['', [Validators.required, Validators.min(this.minMeasurement), Validators.max(this.maxFeet)]],
       heightInches: ['', [Validators.required, Validators.min(this.minMeasurement), Validators.max(this.maxInches)]],
       isolation: ['', Validators.required]
     }),
 
     // Interdisciplinary team
     interdisciplinaryTeam: this.fb.array([]),
     activeMedicalProblems: this.fb.array([]),
     allergies: this.fb.array([]),
 
     // profile pic name
     profilePicName: ['']
   });
 
   /**
    * The patient's profile picture.
    */
   profilePic?: File;
 
   /**
    * All MRNs that are already in use in the "patients" collection in Firestore.
    */
   mrns: string[] = [];
 
   /**
    * Stores the subscription to the Observable that retrieves all patients in 
    * the "patients" collection.
    */
   mrnsSub?: Subscription;
 
   /**
    * The options for the "Code Status" input.
    */
   codeStatusOptions = [
     new FormOption("Full"),
     new FormOption("Limited"),
     new FormOption("DNR"),
     new FormOption("Comfort Care")
   ]
 
   /**
    * The options for the "Sex" input.
    */
   sexOptions = [
     new FormOption(FEMALE),
     new FormOption(MALE)
   ];
 
   constructor(private router: Router,
               private fb: UntypedFormBuilder, 
               private patientService: PatientService,
               private userService: UserService) { }
 
   /**
    * Get all MRNs that are already in use by existing patients.
    */
   ngOnInit(): void {
     // Push each existing patient MRN into the mrns list
     this.mrnsSub = this.patientService.getAllMRNs().pipe(
       map((actionArray) => {
         actionArray.forEach((val) => {
           this.mrns.push(val.payload.doc.id)
         })
       })
     ).subscribe(() => {
       // Add validator to MRN FormControl to ensure it is unique
       this.newPatientForm.controls['id'].addValidators([uniqueEntryValidator(this.mrns)]);
     });
   }
 
   ngOnDestroy(): void {
     this.mrnsSub?.unsubscribe();
   }

   prefillForm() {
    if(this.prefill) {
      console.log("Prefill this!")
    }
   }
 
   /**
    * Generate a random 6-digit number, where the first digit
    * is never 0. Set the ID FormControl to this value.
    */
   generateMRN() {
     let mrn = "" + Math.floor(1000000000 + Math.random() * 9000000000);
     this.idFormControl.setValue(mrn);
   }
 
   /**
    * Adds a FormGroup to a FormArray, depending on the desired FormArray. 
    * Default values of the controls in the FormGroup are empty strings.
    */
     addFormGroup(type: string) {
       let formGroup!: UntypedFormGroup;
       let formArray!: UntypedFormArray;
 
       // Create form group to push to form array
       switch(type.toLocaleLowerCase()) {
         case "team": {
           formGroup = this.fb.group({ 
             specialization: ['', Validators.required],
             name: ['', Validators.required],
             title: ['']
           });
           formArray = this.teamFormArray;
           break;
         }
         case "problem": {
           formGroup = this.fb.group({ 
             name: ['', Validators.required],
             altName: ['']
           });
           formArray = this.activeMedProblemsFormArray;
           break;
         }
         case "allergy": {
           formGroup = this.fb.group({ 
             name: ['', Validators.required],
             altName: ['']
           });
           formArray = this.allergiesFormArray;
           break;
         }
       }
 
       formArray.push(formGroup);
   }
 
   /**
    * @param index The index of the FormGroup to delete in the FormArray.
    * 
    * Deletes the FormGroup at the specified index in the specified FormArray.
    */
   deleteFormGroup(index: number, type: string) {
     switch(type.toLocaleLowerCase()) {
       case "team" : {
         this.teamFormArray.removeAt(index);
         break;
       }
       case "problem" : {
         this.activeMedProblemsFormArray.removeAt(index);
         break;
       }
       case "allergy" : {
         this.allergiesFormArray.removeAt(index);
         break;
       }
       default: {
         console.log(type, "is not a valid FormArray descriptor!")
       }
     }
   }
 
   /**
    * Show uploaded file as a small image.
    * 
    * @param event 
    */
   onFileChange(event: any) {
     // Display image below upload area
     let image = document.getElementById('img') as HTMLImageElement;
     let file = event.target.files[0];
     if(image) {
       if(file) {
         image.height = 200;
         image.src = URL.createObjectURL(event.target.files[0]);
       }
       else {
         image.height = 0;
         image.src = "";
       }
     }
 
     // Convert image to File
     this.profilePic = event.target.files[0];
     this.profilePicNameFormControl.setValue(this.profilePic?.name);
   }
 
   /**
    * Create patient using the patient form and stores height information as inch unit.
    */
   createPatient(): void {
     // Format form as Patient object
     let newPatient = new Patient();
 
     // Change height in feet to height in inches, store only inches in patient
     let heightInches = (this.heightFeetFormControl.value * 12) + this.heightInchesFormControl.value;
 
     // Remove heightFeet from the object, since we converted it to inches
     let formValue = this.newPatientForm.value;
     delete formValue.heightFeet;
 
     // Assign form value to Patient object
     Object.assign(newPatient, formValue);
 
     // Set specific fields
     newPatient.setHeight(heightInches);
     newPatient.setDOB(this.getDOBTimestamp());
     newPatient.setMRN(newPatient.id);
 
     // Add patient to user's patient list
     this.userService.addPatientId(newPatient.getId());
 
     // Send formatted patient to PatientService
     this.patientService.createPatient(newPatient, this.profilePic, () => {
       // Navigate to newly-created patient dashboard
       this.router.navigate(['/patient/patients', newPatient.id]);
 
       // Reset form
       this.newPatientForm.reset();
     })
   }
 
   /**
    * 
    * @returns The date of birth as a Timestamp object.
    */
   getDOBTimestamp() {
     let date = new Date(this.dobFormControl.value);
     return Timestamp.fromDate(date);
   }
 
   get firstNameFormControl(): UntypedFormControl {
     return this.newPatientForm.controls.firstName as UntypedFormControl;
   }
 
   get middleNameFormControl(): UntypedFormControl {
     return this.newPatientForm.controls.middleName as UntypedFormControl;
   }
 
   get lastNameFormControl(): UntypedFormControl {
     return this.newPatientForm.controls.lastName as UntypedFormControl;
   }
 
   get idFormControl(): UntypedFormControl {
     return this.newPatientForm.controls.id as UntypedFormControl;
   }
 
   get generalInfoFormGroup(): UntypedFormGroup {
     return this.newPatientForm.get('generalInfo') as UntypedFormGroup;
   }
 
   get codeStatusFormControl(): UntypedFormControl {
     return this.newPatientForm.get('generalInfo.codeStatus') as UntypedFormControl;
   }
 
   get dobFormControl(): UntypedFormControl {
     return this.newPatientForm.get('generalInfo.dob') as UntypedFormControl;
   }
 
   get ageFormControl(): UntypedFormControl {
     return this.newPatientForm.get('generalInfo.age') as UntypedFormControl;
   }
 
   get sexFormControl(): UntypedFormControl {
     return this.newPatientForm.get('generalInfo.sex') as UntypedFormControl;
   }
 
   get weightFormControl(): UntypedFormControl {
     return this.newPatientForm.get('generalInfo.weight') as UntypedFormControl;
   }
 
   get heightFeetFormControl(): UntypedFormControl {
     return this.newPatientForm.get('generalInfo.heightFeet') as UntypedFormControl;
   }
 
   get heightInchesFormControl(): UntypedFormControl {
     return this.newPatientForm.get('generalInfo.heightInches') as UntypedFormControl;
   }
 
   get isolationFormControl(): UntypedFormControl {
     return this.newPatientForm.get('generalInfo.isolation') as UntypedFormControl;
   }
 
   // Form Arrays
   get teamFormArray(): UntypedFormArray {
     return this.newPatientForm.controls.interdisciplinaryTeam as UntypedFormArray;
   }
 
   get activeMedProblemsFormArray(): UntypedFormArray {
     return this.newPatientForm.controls.activeMedicalProblems as UntypedFormArray;
   }
 
   get allergiesFormArray(): UntypedFormArray {
     return this.newPatientForm.controls.allergies as UntypedFormArray;
   }
 
   get profilePicNameFormControl(): UntypedFormControl {
     return this.newPatientForm.controls.profilePicName as UntypedFormControl;
   }

}
