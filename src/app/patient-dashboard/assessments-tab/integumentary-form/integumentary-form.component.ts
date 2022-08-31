import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { AssessmentForm } from 'src/app/shared/assessment-form.component';
import { FormOption } from 'src/app/shared/models/form-option.model';
import { careOptions, skinAppearanceOptions, stagingOptions } from './integumentary-form.metadata';

@Component({
  selector: 'app-integumentary-form',
  templateUrl: './integumentary-form.component.html',
  styleUrls: ['./integumentary-form.component.scss', '../assessments-tab.component.scss'],
})
export class IntegumentaryFormComponent extends AssessmentForm implements OnInit {
  constructor() {
    super();
    this.controlList = [{ control: 'skinAppearance', default: false, wnl: false }];
  }

  ngOnInit(): void {}

  skinAppearanceOptions = skinAppearanceOptions;
  stagingOptions = stagingOptions;
  careOptions = careOptions;

  get skinAppearanceDefault() {
    return this.controlList[0].default;
  }

  get skinAppearanceFormControl(): UntypedFormControl {
    return this.formGroup.controls.skinAppearance as UntypedFormControl;
  }

  get locationFormControl(): UntypedFormControl {
    return this.formGroup.get('wounds.location') as UntypedFormControl;
  }

  get stagingFormControl(): UntypedFormControl {
    return this.formGroup.get('wounds.staging') as UntypedFormControl;
  }

  get careFormControl(): UntypedFormControl {
    return this.formGroup.get('wounds.care') as UntypedFormControl;
  }
}
