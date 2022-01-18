import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormOption } from 'src/app/interface/form-option.model';
import { Medication } from 'src/app/interface/medication.model';
import { ActionName, TableEvent } from 'src/app/interface/table-action.model';
import { MedicationService } from 'src/app/services/medication.service';

@Component({
  selector: 'app-med-dialog',
  templateUrl: './med-dialog.component.html',
  styleUrls: ['./med-dialog.component.scss']
})
export class MedDialogComponent implements OnInit {

  // Specifies the content to render within the dialog
  type: string = "";

  // Title of the dialog box
  title: string = "";

  // Local variable representation of ActionName enum; allows us to use
  // the enum in the template file
  action = ActionName;

  // Medication that is being added/edited/deleted
  med: Medication = new Medication();

  // Boolean for the dialog box's "Cancel" button
  focusCancel: boolean = false;

  // List of medication administration routes
  routes = [
    new FormOption("im", "IM (Intramuscular)"),
    new FormOption("inhalation", "Inhalation"),
    new FormOption("iv", "IV (Intravenous)"),
    new FormOption("ns", "NS (Sublingual)"),
    new FormOption("oral", "Oral"),
    new FormOption("sl", "SL (Sublingual)"),
    new FormOption("sq", "SQ (Subcutaneous)"),
    new FormOption("topical", "Topical"),
    new FormOption("other", "Other"),
  ]

  constructor(
    public dialogRef: MatDialogRef<MedDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: TableEvent,
    private medService: MedicationService
  ) { }

  // Change title and type depending on what action is passed to the dialog
  ngOnInit(): void {
    Object.assign(this.med, this.data.data);
    switch(this.data.action.name) {
      case ActionName.Add: {
        this.type = ActionName.Add;
        this.title = "New Medication";
        break;
      }
      case ActionName.Edit: {
        this.type = ActionName.Edit;
        this.title = "Edit Medication";
        break;
      }
      case ActionName.Delete: {
        this.focusCancel = true;
        this.type = ActionName.Delete;
        this.title = "Delete Medication";
        break;
      }
      default: {
        this.title = "Error";
      }
    }
  }

  addMedication(): void {
    this.medService.createMedication(this.med)
    this.dialogRef.close();
  }

  updateMedication(): void {
    this.medService.updateMedication(this.med);
    this.dialogRef.close();
  }

  deleteMedication(): void {
    this.medService.deleteMedication(this.med.id);
    this.dialogRef.close();
  }
}
