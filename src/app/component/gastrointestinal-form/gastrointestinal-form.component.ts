import { Component, OnInit } from '@angular/core';
import { Timestamp } from 'firebase/firestore';
import { AssessmentForm } from 'src/app/shared/assessment-form.component';
import { Gastrointestinal } from 'src/app/interface/assessment.model';
import { FormOption } from 'src/app/interface/form-option.model';

@Component({
  selector: 'app-gastrointestinal-form',
  templateUrl: './gastrointestinal-form.component.html',
  styleUrls: ['./gastrointestinal-form.component.scss']
})
export class GastrointestinalFormComponent extends AssessmentForm<Gastrointestinal> implements OnInit {

  // Used to store the date provided by the DatePicker
  date: Date = new Date();
  minDate: Date;
  maxDate: Date;

  bowelSounds = [
    new FormOption("hypoactive", "Hypoactive"),
    new FormOption("hyperactive", "Hyperactive"),
    new FormOption("absent", "absent"),
  ]

  emesisOptions = [
    new FormOption("small", "Small"),
    new FormOption("medium", "Medium"),
    new FormOption("large", "Large"),
  ]

  stomaSiteColors = [
    new FormOption("pink", "Pink"),
    new FormOption("beefy red", "Beefy red"),
    new FormOption("pale", "Pale"),
    new FormOption("purple", "Purple"),
  ]

  constructor() { 
    super();
    const currentYear = new Date().getFullYear();
    this.minDate = new Date(currentYear - 20, 0, 1);
    this.maxDate = new Date();
  }

  ngOnInit(): void {
  }

  /**
   * updateTimestampData
   * 
   * Converts Angular Date object to Firebase Timestamp object.
   */
  setDateAsTimestamp() {
    this.data.dateLastBM = Timestamp.fromDate(this.date);
  }
}
