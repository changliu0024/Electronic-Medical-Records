import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { Timestamp } from 'firebase/firestore';
import { Vital } from 'src/app/types/vitals.type';

@Component({
  selector: 'app-vitals-form',
  templateUrl: './vitals-form.component.html',
  styleUrls: ['./vitals-form.component.scss']
})
export class VitalsFormComponent implements OnInit {

  vitalsForm = this.fb.group({
    heartRate: [''],
    oxySat: [''],
    oxygen: [''],
    respirations: [''],
    temperature: [''],
    systolic: [''],
    diastolic: ['']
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
      this.vitalsForm.value.oxygen,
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

  get heartRateFormControl(): FormControl {
    return this.vitalsForm.controls.heartRate as FormControl;
  }

  get oxySatFormControl(): FormControl {
    return this.vitalsForm.controls.oxySat as FormControl;
  }

  get oxygenFormControl(): FormControl {
    return this.vitalsForm.controls.oxygen as FormControl;
  }

  get respirationsFormControl(): FormControl {
    return this.vitalsForm.controls.respirations as FormControl;
  }

  get temperatureFormControl(): FormControl {
    return this.vitalsForm.controls.temperature as FormControl;
  }

  get systolicFormControl(): FormControl {
    return this.vitalsForm.controls.systolic as FormControl;
  }

  get diastolicFormControl(): FormControl {
    return this.vitalsForm.controls.diastolic as FormControl;
  }

}
