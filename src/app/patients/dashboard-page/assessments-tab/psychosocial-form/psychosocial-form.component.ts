import { Component, OnInit } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { AssessmentFormComponent } from 'src/app/shared/assessment-form.component';
import { moodOptions } from './psychosocial-form.metadata';

@Component({
  selector: 'app-psychosocial-form',
  templateUrl: './psychosocial-form.component.html',
  styleUrls: ['./psychosocial-form.component.scss', '../assessments-tab.component.scss'],
})
export class PsychosocialFormComponent extends AssessmentFormComponent implements OnInit {
  constructor() {
    super();
  }

  ngOnInit(): void {}

  reset() {
    this.controlList = [{ control: 'mood', default: false, wnl: false }];
  }

  moodIndex = 0;
  moodOptions = moodOptions;

  get moodDefault() {
    return this.controlList[this.moodIndex].default;
  }

  get moodFormControl(): UntypedFormControl {
    return this.formGroup.controls.mood as UntypedFormControl;
  }

  get suicidalFormControl(): UntypedFormControl {
    return this.formGroup.controls.suicidal as UntypedFormControl;
  }
}
