import { Component, OnInit } from '@angular/core';
import { FormArray, UntypedFormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Patient } from 'src/app/types/patient.type';
import { PatientService } from 'src/app/services/patient.service';
import { FormOption } from 'src/app/types/form-option.type';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';
import { Timestamp } from 'firebase/firestore';
import { uniqueEntryValidator } from 'src/app/directives/unique-entry.directive';
import { Subscription } from 'rxjs';
import { map } from 'rxjs/operators';
import { female, male } from 'src/app/global';

export interface MedicalConditionForm {
  name: string;
  altName: string;
}

export interface InterdisciplinaryTeamForm {
  specialization: string;
  name: string;
  title: string;
}

@Component({
  selector: 'app-create-patient',
  templateUrl: './create-patient.component.html',
  styleUrls: ['./create-patient.component.scss']
})
export class CreatePatientComponent implements OnInit {

  prefillForm: boolean = false;

  constructor(private router: Router, private route: ActivatedRoute, private fb: UntypedFormBuilder, 
    private patientService: PatientService, private userService: UserService) { 
    // Get id from the router URL, set from PatientList component
    let pId = this.route.snapshot.paramMap.get('id');
    if(!pId) {
      this.router.navigate(['/page-not-found']);
    }
    else {
      this.prefillForm = true;
    }
  }

  ngOnInit(): void { }
}
