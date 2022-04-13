import { Component, Input, OnInit } from '@angular/core';
import { Assessment } from 'src/app/type/assessment.type';
import { TableColumn } from 'src/app/type/table-column.type';

@Component({
  selector: 'app-assessments-history-tab',
  templateUrl: './assessments-history-tab.component.html',
  styleUrls: ['./assessments-history-tab.component.scss']
})
export class AssessmentsHistoryTabComponent implements OnInit {

  @Input() assessments: Assessment[] = [];

  displayedColumns = ["date/time"]
  selectedRow: number = 0;

  constructor() { }

  ngOnInit(): void {
  }

  selectRow(row: any, index: number): void {
    this.selectedRow = index
  }

  get hasAssessments(): boolean {
    return this.assessments.length > 0;
  }

  get integumentary() {
    return this.assessments[this.selectedRow].integumentary;
  }
}
