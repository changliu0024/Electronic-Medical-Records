import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PageComponent } from 'src/app/base/page.component';
import { MedDialogComponent } from 'src/app/component/med-dialog/med-dialog.component';
import { Medication } from 'src/app/interface/medication.model';
import { TableColumn } from 'src/app/interface/table-column.model';
import { MedicationService } from 'src/app/services/medication.service';

@Component({
  selector: 'app-medication-list',
  templateUrl: './medication-list.component.html',
  styleUrls: ['./medication-list.component.scss']
})
export class MedicationListComponent extends PageComponent implements OnInit {

  medications: Medication[] = [];

  // Medication table configurations
  public columns: TableColumn[] = [
    new TableColumn("Name", "name",
      (element: Medication) => element.getName()),
    new TableColumn("ID", "id",
    (element: Medication) => element.getId()),
    new TableColumn("Intake", "intake",
    (element: Medication) => element.getIntake()),
    new TableColumn("Description", "desc",
    (element: Medication) => element.getDescription()),
  ];

  constructor(private medService: MedicationService,
              public dialog: MatDialog) { 
    super();
  }

  ngOnInit(): void {
    super.ngOnInit();
    this.getMedications();
  }

  getMedications(): void {
    this.medService.getMedications().subscribe(actionArray => {
      this.medications = actionArray.map(item => {
        let med = new Medication();
        let obj = { id: item.payload.doc.id, ...item.payload.doc.data() as object };
        Object.assign(med, obj)
        return med;
      })
      this.isLoading = false;
    })
  }

  openMedDialog(): void {
    const dialogRef = this.dialog.open(MedDialogComponent, {
      width: '250px',
      data: new Medication(),
    });

    dialogRef.afterClosed().subscribe((result: Medication) => {
      this.medService.createMedication(result);
    });
  }

}