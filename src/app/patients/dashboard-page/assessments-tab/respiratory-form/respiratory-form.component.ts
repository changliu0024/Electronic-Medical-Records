import { Component, OnInit } from '@angular/core';
import { AssessmentFormComponent } from 'src/app/shared/assessment-form.component';
import { UntypedFormControl } from '@angular/forms';
import {
  coughDescriptionOptions,
  lungSoundOptions,
  productiveDescriptionOptions,
  qualityOptions,
} from './respiratory-form.metadata';

@Component({
  selector: 'app-respiratory-form',
  templateUrl: './respiratory-form.component.html',
  styleUrls: ['./respiratory-form.component.scss', '../assessments-tab.component.scss'],
})
export class RespiratoryFormComponent extends AssessmentFormComponent implements OnInit {
  constructor() {
    super();
    this.reset();
  }

  ngOnInit(): void {
    // Create listener on cough form control to reset cough Description form control value
    this.coughFormControl.valueChanges.subscribe(() => {
      // Only reset the other controls if the current value is false
      if (!this.isCoughPresent) {
        this.coughDescriptionFormControl.setValue('');
        this.productiveDescriptionFormControl.setValue([], { onlySelf: true });
      }
    });

    // Clear the "Other Lung Sound" controls if the user switches from "Other" to a different option
    this.rulFormControl.valueChanges.subscribe((value: string) => {
      if (value != 'Other') {
        this.otherRULFormControl.setValue('');
      }
    });
    this.rmlFormControl.valueChanges.subscribe((value: string) => {
      if (value != 'Other') {
        this.otherRMLFormControl.setValue('');
      }
    });
    this.rllFormControl.valueChanges.subscribe((value: string) => {
      if (value != 'Other') {
        this.otherRLLFormControl.setValue('');
      }
    });
    this.lulFormControl.valueChanges.subscribe((value: string) => {
      if (value != 'Other') {
        this.otherLULFormControl.setValue('');
      }
    });
    this.lllFormControl.valueChanges.subscribe((value: string) => {
      if (value != 'Other') {
        this.otherLLLFormControl.setValue('');
      }
    });
  }

  reset() {
    this.controlList = [
      { control: 'quality', default: 'WNL', wnl: false },
      { control: 'rul', default: 'WNL', wnl: false },
      { control: 'rll', default: 'WNL', wnl: false },
      { control: 'rml', default: 'WNL', wnl: false },
      { control: 'lul', default: 'WNL', wnl: false },
      { control: 'lll', default: 'WNL', wnl: false },
    ];
  }

  /**
   * Respiratory Pattern
   */

  qualityIndex = 0;

  qualityOptions = qualityOptions;

  get qualityDefault() {
    return this.controlList[this.qualityIndex].default;
  }

  get rhythmFormControl(): UntypedFormControl {
    return this.formGroup.get('respiratoryPattern.irregularRhythm') as UntypedFormControl;
  }

  get qualityFormControl(): UntypedFormControl {
    return this.formGroup.get('respiratoryPattern.quality') as UntypedFormControl;
  }

  /**
   * Lung Sounds
   */

  rulIndex = 1;
  rllIndex = 2;
  rmlIndex = 3;
  lulIndex = 4;
  lllIndex = 5;

  lungSoundOptions = lungSoundOptions;

  get lungSoundDefault() {
    return this.controlList[1].default;
  }

  get rulFormControl(): UntypedFormControl {
    return this.formGroup.get('lungSounds.rul') as UntypedFormControl;
  }

  get otherRULFormControl(): UntypedFormControl {
    return this.formGroup.get('lungSounds.otherRul') as UntypedFormControl;
  }

  get isOtherRUL() {
    return this.rulFormControl.value == 'Other';
  }

  get rllFormControl(): UntypedFormControl {
    return this.formGroup.get('lungSounds.rll') as UntypedFormControl;
  }

  get otherRLLFormControl(): UntypedFormControl {
    return this.formGroup.get('lungSounds.otherRll') as UntypedFormControl;
  }

  get isOtherRLL() {
    return this.rllFormControl.value == 'Other';
  }

  get rmlFormControl(): UntypedFormControl {
    return this.formGroup.get('lungSounds.rml') as UntypedFormControl;
  }

  get otherRMLFormControl(): UntypedFormControl {
    return this.formGroup.get('lungSounds.otherRml') as UntypedFormControl;
  }

  get isOtherRML() {
    return this.rmlFormControl.value == 'Other';
  }

  get lulFormControl(): UntypedFormControl {
    return this.formGroup.get('lungSounds.lul') as UntypedFormControl;
  }

  get otherLULFormControl(): UntypedFormControl {
    return this.formGroup.get('lungSounds.otherLul') as UntypedFormControl;
  }

  get isOtherLUL() {
    return this.lulFormControl.value == 'Other';
  }

  get lllFormControl(): UntypedFormControl {
    return this.formGroup.get('lungSounds.lll') as UntypedFormControl;
  }

  get otherLLLFormControl(): UntypedFormControl {
    return this.formGroup.get('lungSounds.otherLll') as UntypedFormControl;
  }

  get isOtherLLL() {
    return this.lllFormControl.value == 'Other';
  }

  /**
   * Cough
   */

  coughDescriptionOptions = coughDescriptionOptions;
  productiveDescriptionOptions = productiveDescriptionOptions;

  get coughFormControl(): UntypedFormControl {
    return this.formGroup.controls.cough as UntypedFormControl;
  }

  get coughDescriptionFormControl(): UntypedFormControl {
    return this.formGroup.controls.coughDescription as UntypedFormControl;
  }

  get productiveDescriptionFormControl(): UntypedFormControl {
    return this.formGroup.controls.productiveDescription as UntypedFormControl;
  }

  get isCoughPresent(): boolean {
    return this.coughFormControl.value;
  }

  get isCoughProductive(): boolean {
    return (this.coughDescriptionFormControl.value as string).toLocaleLowerCase() == 'productive';
  }
}
