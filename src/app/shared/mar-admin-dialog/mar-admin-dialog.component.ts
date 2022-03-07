import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MarAdminDialogData } from 'src/app/component/mar-tab/mar-tab.component';

@Component({
  selector: 'app-mar-admin-dialog',
  templateUrl: './mar-admin-dialog.component.html',
  styleUrls: ['./mar-admin-dialog.component.scss']
})
export class MarAdminDialogComponent implements OnInit {

  title = "Update Order";

  constructor(public dialogRef: MatDialogRef<MarAdminDialogComponent>,
              @Inject(MAT_DIALOG_DATA) public data: MarAdminDialogData,
              private fb: FormBuilder) { }

  ngOnInit(): void {
  }

}
