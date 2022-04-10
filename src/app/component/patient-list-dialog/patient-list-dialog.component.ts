import { Component, OnInit, Inject } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Patient } from 'src/app/type/patient.type';

export interface PatientListDialogData {
  type: string;
  title: string;
  prompt: string;
  buttonLabel: string;
  patients: Patient[];
}

@Component({
  selector: 'app-patient-list-dialog',
  templateUrl: './patient-list-dialog.component.html',
  styleUrls: ['./patient-list-dialog.component.scss']
})
export class PatientListDialogComponent implements OnInit {

  title: string = "";
  prompt: string = "";
  buttonLabel: string = "";
  type: string = "";
  displayedColumns: string[] = ["id", "name"];
  dataSource: Patient[] = [];
  // TODO: 
  selectedPatients: any[] = [];
  selectedRows: number[] = [];

  constructor(
      public dialogRef: MatDialogRef<PatientListDialogComponent>,
      @Inject(MAT_DIALOG_DATA) public data: PatientListDialogData
    ){ }

  ngOnInit(): void {
    this.title = this.data.title;
    this.prompt = this.data.prompt;
    this.buttonLabel = this.data.buttonLabel;
    this.dataSource = this.data.patients;
    this.type = this.data.type;
  }

  // Quits dialog without assigning patient to the student
  onNoClick(): void {
    this.dialogRef.close();
  }

  /**
   * 
   * @param row patient object passed by the row that was clicked
   * @param index index of the row that was clicked
   * @description Pushes 
   */
  selectPatient(row: Patient, index: number): void {
    let pid = row.getId();

    // If patient has been selected already, de-select it; otherwise, add 
    // patient ID and index to arrays
    if(this.selectedPatients.includes(pid)) {
      this.selectedPatients = this.selectedPatients.filter((id) => id != pid)
      this.selectedRows = this.selectedRows.filter((i) => i != index)
    }
    else if(this.type === "studentPatient"){
      this.selectedPatients.push(row);
      this.selectedRows.push(index);
    }
    else {
      this.selectedPatients.push(row.getId());
      this.selectedRows.push(index);
    }
  }

  isSelected(index: number) {
    return this.selectedRows.includes(index);
  }
}
