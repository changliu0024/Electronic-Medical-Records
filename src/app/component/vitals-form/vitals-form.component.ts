import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Timestamp } from 'firebase/firestore';
import { Vital } from 'src/app/interface/vitals.model';

@Component({
  selector: 'app-vitals-form',
  templateUrl: './vitals-form.component.html',
  styleUrls: ['./vitals-form.component.scss']
})
export class VitalsFormComponent implements OnInit {

  vitalsForm = this.fb.group({
    heartRate: ['', Validators.required],
    oxySat: ['', Validators.required],
    respirations: ['', Validators.required],
    temperature: ['', Validators.required],
    systolic: ['', Validators.required],
    diastolic: ['', Validators.required]
  });

  @Output() newVitalEvent = new EventEmitter<Vital>();

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
  }

  addNewVital(): void {
    // We assume nothing from the vitals array can be truly deleted, so use
    //  array length as vitals ID
    let newVital = new Vital(
      Timestamp.fromDate(new Date()), 
      this.vitalsForm.value.heartRate, 
      this.vitalsForm.value.oxySat,
      this.vitalsForm.value.respirations,
      this.vitalsForm.value.temperature,
      this.vitalsForm.value.systolic,
      this.vitalsForm.value.diastolic,
      false
    );

    this.vitalsForm.reset();

    // Emit the new vital to vitals-tab, which calls addVital(newVital)
    this.newVitalEvent.emit(newVital);
  }

}
