import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Medication } from 'src/app/interface/medication.model';

@Component({
  selector: 'app-med-dialog',
  templateUrl: './med-dialog.component.html',
  styleUrls: ['./med-dialog.component.scss']
})
export class MedDialogComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<MedDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Medication,
  ) { }

  ngOnInit(): void {
  }
}
