import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PageComponent } from 'src/app/base/page.component';
import { MedDialogComponent } from 'src/app/component/med-dialog/med-dialog.component';
import { Medication } from 'src/app/interface/medication.model';
import { ActionName, TableAction, TableEvent } from 'src/app/interface/table-action.model';
import { TableColumn } from 'src/app/interface/table-column.model';
import { MedicationService } from 'src/app/services/medication.service';

@Component({
  selector: 'app-medication-list',
  templateUrl: './medication-list.component.html',
  styleUrls: ['./medication-list.component.scss']
})
export class MedicationListComponent extends PageComponent implements OnInit {

  medications: Medication[] = [];

  // Local variable representation of ActionName enum; allows us to use
  // the enum in the template file
  action = ActionName;

  // Medication table configurations
  columns: TableColumn[] = [
    new TableColumn("Name", "name",
      (element: Medication) => element.getName()),
    new TableColumn("ID", "id",
    (element: Medication) => element.getId()),
    new TableColumn("Route", "route",
    (element: Medication) => element.getRoute()),
    new TableColumn("Dosage", "dosage",
    (element: Medication) => element.getDosage()),
  ];

  actions: TableAction[] = [
    new TableAction("Edit", "edit"),
    new TableAction("Delete", "delete"),
  ]

  constructor(private medService: MedicationService,
              public dialog: MatDialog) { 
    super();
  }

  ngOnInit(): void {
    super.ngOnInit();
    this.getMedications();
  }

  // Read all medications from Firestore
  getMedications(): void {
    this.medService.getMedications().subscribe(actionArray => {
      this.medications = actionArray.map(item => {
        let med = new Medication();
        let obj = { id: item.payload.doc.id, ...item.payload.doc.data() as object };
        Object.assign(med, obj)
        return med;
      })
      // Sort medications by name
      this.medications.sort((a, b) => a.name.localeCompare(b.name))
      
      this.isLoading = false;
    })
  }

  /**
   * openMedDialog
   * 
   * @param event Specifies the action to carry out and the Medication object to act upon
   */
  public openMedDialog(event?: TableEvent) {
    // If event was not specified, assume action is an "Add medication"
    if(!event) {
      // Create new Table Event for "Add medication" operation
      event = new TableEvent(
        new TableAction("Add", "add"),
        new Medication()
      )
    }

    const dialogRef = this.dialog.open(MedDialogComponent, {
      width: '250px',
      data: event,
    });
  }

}