import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PageComponent } from 'src/app/shared/page.component';
import { FileUploadDialogComponent } from 'src/app/shared/file-upload-dialog/file-upload-dialog.component';
import { MedDialogComponent } from 'src/app/component/med-dialog/med-dialog.component';
import { Medication } from 'src/app/type/medication.type';
import { ActionName, TableAction, TableEvent } from 'src/app/type/table-action.enum';
import { TableColumn } from 'src/app/type/table-column.type';
import { MedicationService } from 'src/app/services/medication.service';
import { ConfirmationDialogComponent } from 'src/app/shared/confirmation-dialog/confirmation-dialog.component';

// To download barcodes
import * as JsBarcode from 'jsbarcode';
import { saveAs } from 'file-saver';
import { jsPDF } from 'jspdf';


@Component({
  selector: 'app-medication-list',
  templateUrl: './medication-list.component.html',
  styleUrls: ['./medication-list.component.scss']
})
export class MedicationListComponent extends PageComponent implements OnInit {

  medications: Medication[] = [];
  ids: string[] = [];

  importedMeds: string = "";
  importErrors: string[] = [];

  // Local variable representation of ActionName enum; allows us to use
  // the enum in the template file
  action = ActionName;

  // Medication table configurations
  columns: TableColumn[] = [
    new TableColumn("Name", "name",
      (element: Medication) => element.getName()),
    new TableColumn("ID", "id",
      (element: Medication) => element.getId()),
    new TableColumn("Routes", "routes",
      (element: Medication) => element.getRoutesAsCSV()),
  ];

  actions: TableAction[] = [
    new TableAction("Download Barcode", "get_app"),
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

  /**
   * getMedications
   *
   * Gets all objects from the "medications" collection in Firestore and converts
   * them into Medication objects. Sorts the medications by name and assigns the
   * 'id' property an array of medication ids (for use in the dialog form validation).
   */
  getMedications(): void {
    this.medService.getMedications().subscribe(actionArray => {
      this.medications = actionArray.map(item => {
        let med = new Medication();
        let obj = { id: item.payload.doc.id, ...item.payload.doc.data() as object };
        Object.assign(med, obj)
        return med;
      })
      // Sort medications by name
      this.medications.sort((a, b) => a.name.localeCompare(b.name));

      this.ids = this.medications.map(med => med.id);

      this.isLoading = false;
    })
  }

  handleAction(event?: TableEvent) {
    if(event?.action.name == "Download Barcode") {
      this.downloadBarcode(event.data as Medication);
    }
    else {
      this.openMedDialog(event);
    }
  }

  generateHTMLCanvasElement(med: Medication): HTMLCanvasElement {
    JsBarcode("#barcode", med.getId(), {
      width: 1,
      height: 40,
    });

    // Reference: https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob
    return document.getElementById('barcode') as HTMLCanvasElement;
  }

  public downloadBarcode(med: Medication) {
    let barcode = this.generateHTMLCanvasElement(med);
    barcode.toBlob(function(blob) {
      if(blob) {
        saveAs(blob, med.getId() + '_barcode.png');
      }
      else {
        console.log("Error: unable to download barcode!")
      }
    });
  }

  public downloadAllBarcodes() {
    const pdf = new jsPDF();

    let pageHeight= pdf.internal.pageSize.height;

    let y = 10;
    this.medications.forEach((med) => {
      let barcode = this.generateHTMLCanvasElement(med);
      let w = barcode.width / 4;
      let h = barcode.height / 4;

      if (y + h >= pageHeight) {
        pdf.addPage();
        y = 10 // Restart height position
      }

      pdf.addImage(barcode, 'png', 10, y, w, h);
      y += h + 10;
    })


    pdf.save("barcodes.pdf");
  }

  /**
   * openMedDialog
   *
   * @param event Specifies the action to carry out and the Medication object to act upon
   *
   * Opens a MedDialogComponent. Passes a TableEvent object as data to the dialog.
   * The TableEvent object contains:
   *    o A TableAction object
   *    o An object containing a Medication object and an array of ids
   * The array of ids is used to in the "Add" action to check an inputted medication ID
   * against currently existing medication IDs.
   */
  public openMedDialog(event?: TableEvent) {
    // If event was not specified, assume action is an "Add medication"
    if (!event) {
      // Create new Table Event for "Add medication" operation
      // Pass a new medication and the list of IDs for validation
      event = new TableEvent(
        new TableAction("Add", "add"),
        { medication: new Medication(), ids: this.ids }
      )
    }
    // If the event is specified (edit or delete), don't pass any ids since
    // they are not needed
    else {
      event.data = { medication: event.data, ids: [] }
    }

    const dialogRef = this.dialog.open(MedDialogComponent, {
      width: '500px',
      data: event,
    });
  }

  /**
   * openImportMedDialog
   *
   * Opens a FileUploadDialogComponent.
   */
  openImportMedDialog() {
    this.importErrors = [];
    const dialogRef = this.dialog.open(FileUploadDialogComponent, {
      width: '500px',
      data: { title: "Import Medications", fileResult: this.importedMeds }
    })

    // result is string, since fileReader returns string after parsing file
    dialogRef.afterClosed().subscribe((result: string) => {
      this.createMeds(result);
    })
  }

  createMeds(medListString: string) {
    // Ignore first row, since first row is column headers
    let newMeds = medListString.split('\r').slice(1);
    this.isLoading = true;
    newMeds.forEach((medString) => {
      // Try to add data; if data is not valid, add to errors array
      try {
        let medParams = medString.split(',').filter(x => x != "").map(x => x.trim());
        let routes = medParams[1].split('/').sort((a, b) => a.localeCompare(b))

        // Parameter order: id, name, route
        let med = new Medication(medParams[2], medParams[0], routes)
        this.medService.createMedication(med);
      }
      catch (e) {
        this.importErrors.push(medString)
      }
    })

    this.isLoading = false;

    // Display errors, if any
    if (this.importErrors.length > 0) {
      let errorString = this.importErrors.join("\n")
      console.error("Could not import the following data:\n", errorString,
        "\nVerify that your file is correctly formatted and that no data is missing.")
      // TODO: make this a dialog box
    }
  }

  deleteAllMeds() {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '400px',
      data: { title: "Delete All Medications", body: "Are you sure you want to delete all medications?" }
    })

    // result is string, since fileReader returns string after parsing file
    dialogRef.afterClosed().subscribe((deleteMeds: boolean) => {
      if (deleteMeds && this.medications.length > 0) {
        this.isLoading = true;
        this.medications.forEach((med) => {
          this.medService.deleteMedication(med.id);
        })
        this.isLoading = false;
      }
    })
  }
}