import { Component, OnInit } from '@angular/core';
import { Patient } from 'src/app/shared/models/patient.model';
import { Router } from '@angular/router';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';

@Component({
  selector: 'app-student-patient-select-dialog',
  templateUrl: './student-patient-select-dialog.component.html',
  styleUrls: ['./student-patient-select-dialog.component.scss'],
})
export class StudentPatientSelectDialogComponent implements OnInit {
  displayedColumns: string[] = ['id', 'name'];
  dataSource: any[] = [];
  selectedPatient: Patient = new Patient();
  selectedRow: number = -1;

  selectedPatients: Patient[];

  constructor(private router: Router, public dialogRef: DynamicDialogRef, public config: DynamicDialogConfig) {
    this.selectedPatients = config.data.selectedPatients;
  }

  ngOnInit(): void {
    this.dataSource = this.config.data;
  }

  /**
   *  Routes to the patient page and pass down the appropriate UID value
   * bound to the row and close the dialog
   *
   * @param {Patient} row   Patient data of the selected row
   * @param {number} index  Index number of selected row
   */
  selectPatient(row: any, index: number): void {
    // Information in clicked row gets stored in 'selectedPatient'
    this.selectedRow = index;

    this.router.navigate(['studentPatients', row.uid]);
    this.dialogRef.close();
  }
}
