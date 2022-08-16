import { Component, Input, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { HOUR24_DATE_CONFIG } from 'src/app/global';
import { Assessment } from 'src/app/types/assessment.type';

@Component({
  selector: 'app-assessments-history-tab',
  templateUrl: './assessments-history-tab.component.html',
  styleUrls: ['./assessments-history-tab.component.scss'],
})
export class AssessmentsHistoryTabComponent implements OnInit {
  @Input() assessments: Assessment[] = [];

  menuItems: MenuItem[] = [];

  selectedAssessment: Assessment = new Assessment();

  constructor() {}

  ngOnInit(): void {
    if (this.hasAssessments) {
      this.selectedAssessment = this.assessments[0];
    }

    this.menuItems = this.assessments.map((assessment) => {
      return {
        label: this.getAssessmentDateString(assessment),
        command: () => {
          this.selectedAssessment = assessment;
        },
      };
    });
  }

  getAssessmentDateString(assessment: Assessment) {
    return assessment.date.toDate().toLocaleString([], HOUR24_DATE_CONFIG).replace(',', ' @');
  }

  get hasAssessments(): boolean {
    return this.assessments.length > 0;
  }

  get selectedAssessmentDateString(): string {
    if (this.hasAssessments && this.selectedAssessment) {
      return this.selectedAssessment?.date.toDate().toLocaleString([], HOUR24_DATE_CONFIG).replace(',', ' at');
    }
    return 'NULL';
  }

  get cardiovascular() {
    return this.selectedAssessment.cardiovascular;
  }

  get respiratory() {
    return this.selectedAssessment.respiratory;
  }

  get neurological() {
    return this.selectedAssessment.neurological;
  }

  get musculoskeletal() {
    return this.selectedAssessment.musculoskeletal;
  }

  get gastrointestinal() {
    return this.selectedAssessment.gastrointestinal;
  }

  get genitourinary() {
    return this.selectedAssessment.genitourinary;
  }

  get psychosocial() {
    return this.selectedAssessment.psychosocial;
  }

  get integumentary() {
    return this.selectedAssessment.integumentary;
  }
}
