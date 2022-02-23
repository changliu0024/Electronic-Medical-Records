import { Component, OnInit, Inject } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Patient } from 'src/app/type/patient.type';

@Component({
  selector: 'app-patient-list-dialog',
  templateUrl: './patient-list-dialog.component.html',
  styleUrls: ['./patient-list-dialog.component.scss']
})
export class PatientListDialogComponent implements OnInit {

  displayedColumns: string[] = ["id", "name"];
  dataSource: Patient[] = [];
  selectedPatient: Patient = new Patient();
  selectedRow:number = -1;

  constructor(
      public dialogRef: MatDialogRef<PatientListDialogComponent>,
      @Inject(MAT_DIALOG_DATA) public data: any
    ){ }

  ngOnInit(): void {
    this.dataSource = this.data;
  }

  // Quits dialog without assigning patient to the student
  onNoClick(): void {
    this.dialogRef.close();
  }

  selectPatient(row: Patient, index: number): void {
    // Information in clicked row gets stored in 'selectedPatient'
    Object.assign(this.selectedPatient, row);
    console.log(row)
    // Stores clicked row number for highlighting
    this.selectedRow = index
  }
}
