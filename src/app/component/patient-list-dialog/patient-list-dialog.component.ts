import { Component, OnInit, Inject } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Patient } from 'src/app/interface/patient.model';

@Component({
  selector: 'app-patient-list-dialog',
  templateUrl: './patient-list-dialog.component.html',
  styleUrls: ['./patient-list-dialog.component.scss']
})
export class PatientListDialogComponent implements OnInit {

  displayedColumns: string[] = ["id", "name"];
  dataSource: Patient[] = []
  selectedPatient: Patient = new Patient()

  constructor(
      public dialogRef: MatDialogRef<PatientListDialogComponent>,
      @Inject(MAT_DIALOG_DATA) public data: any
    ){ }

  ngOnInit(): void {
    this.dataSource = this.data;
    console.log(this.dataSource);
    console.log(this.data);
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  test(row: Patient): void {
    Object.assign(this.selectedPatient, row);
    console.log(this.selectedPatient);
  }
}
