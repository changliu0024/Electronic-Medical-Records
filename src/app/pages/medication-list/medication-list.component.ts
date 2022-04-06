import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PageComponent } from 'src/app/shared/page.component';
import { FileUploadDialogComponent } from 'src/app/shared/file-upload-dialog/file-upload-dialog.component';
import { MedDialogComponent } from 'src/app/component/med-dialog/med-dialog.component';
import { Medication } from 'src/app/type/medication.type';
import { ActionName, TableAction, TableEvent } from 'src/app/type/table-action.enum';
import { TableColumn } from 'src/app/type/table-column.type';
import { MedicationService } from 'src/app/services/medication.service';
// import * as JsBarcode from 'jsbarcode';
import { ConfirmationDialogComponent } from 'src/app/shared/confirmation-dialog/confirmation-dialog.component';

// To download barcodes
import * as JsBarcode from 'jsbarcode';
import { saveAs } from 'file-saver';
import { jsPDF } from 'jspdf';
import { UserService } from 'src/app/services/user.service';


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
    userService: UserService,
    public dialog: MatDialog) {
    super(userService);
  }

  ngOnInit(): void {
    super.ngOnInit();
    this.getMedications();
  }

  /**
   * getMedications
   *
   * @description Gets all objects from the "medications" collection in Firestore and converts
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

  /**
   * 
   * @param event Specifies the action to carry out and the Medication object to act upon
   * 
   * @description Interprets the event passed by the user clicking a button in the table by calling
   * a specific function based on the button pressed.
   */
  handleAction(event?: TableEvent) {
    if(event?.action.name == "Download Barcode") {
      this.downloadBarcode(event.data as Medication);
    }
    else {
      this.openMedDialog(event);
    }
  }

  /**
   * 
   * @param med 
   * @returns HTMLCanvasElement of the generated barcode
   * 
   */
  generateHTMLCanvasElement(med: Medication): HTMLCanvasElement {
    JsBarcode("#barcode", med.getId(), {
      width: 1,
      height: 40,
    });

    // Reference: https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob
    return document.getElementById('barcode') as HTMLCanvasElement;
  }

  /**
   * 
   * @param med Medication to download barcode for
   * 
   * @description Saves a .png of a barcode to the user's Downloads folder
   */
  public downloadBarcode(med: Medication) {
    let barcode = this.generateHTMLCanvasElement(med);
    barcode.toBlob((blob) => {
      if(blob) {
        saveAs(blob, med.getId() + '_barcode.png');
      }
      else {
        console.log("Error: unable to download barcode!")
      }
    });
  }

  /**
   * downloadAllBarcodes
   * 
   * @description Downloads all barcodes in the medication list in a PDF.
   * Reference: https://github.com/parallax/jsPDF
   */
  public downloadAllBarcodes() {
    const pdf = new jsPDF();  // create PDF object
    let pageHeight= pdf.internal.pageSize.height; // get default page height (in mm)
    let x = 10;   // barcodes will all be 10mm to the right of the page
    let y = 10;   // starting point of page will be 10mm from the top edge
    this.medications.forEach((med) => {
      let barcode = this.generateHTMLCanvasElement(med);  // generate barcode for each medication
      let w = barcode.width / 4;                          // since barcodes tend to be large, scale by
      let h = barcode.height / 4;                         //  1/4 of original size

      // Check if the barcode will go off the page; if so, add a new page
      if (y + h >= pageHeight) {
        pdf.addPage();
        y = 10 // Restart height position
      }

      pdf.addImage(barcode, 'png', x, y, w, h);
      y += h + 10;  // will make the next barcode 10mm below the current one
    })

    // Save the PDF to the user's downloads folder.
    pdf.save("barcodes.pdf");
  }

  /**
   * openMedDialog
   *
   * @param event Specifies the action to carry out and the Medication object to act upon
   * @description Opens a MedDialogComponent. Passes a TableEvent object as data to the dialog.
   * The TableEvent object contains:
   *    o A TableAction object
   *    o An object containing a Medication object and an array of ids
   * The array of ids is used to in the "Add" action to check an inputted medication ID
   * against currently existing medication IDs.
   * After the dialog is closed, execute a REST operation on the current medication
   * based on what action was selected.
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

    // Open dialog
    const dialogRef = this.dialog.open(MedDialogComponent, {
      height: '80%',
      width: '50%',
      data: event,
    });

    // Execute REST operations based on action
    dialogRef.afterClosed().subscribe((med: Medication) => {
      if(med) {
        switch(event?.action.name) {
          case ActionName.Add: {
            this.medService.createMedication(med);
            this.downloadBarcode(med);
            break;
          }
          case ActionName.Edit: {
            this.medService.updateMedication(med);
            break;
          }
          case ActionName.Delete: {
            this.medService.deleteMedication(med.getId())
            break;
          }
          default: {
            console.log(event?.action.name, "is not a valid action!")
          }
        }
      }
    })
  }

  /**
   * openImportMedDialog
   *
   * @description Opens a FileUploadDialogComponent.
   */
  openImportMedDialog() {
    this.importErrors = [];
    const dialogRef = this.dialog.open(FileUploadDialogComponent, {
      height: '40%',
      width: '60%',
      data: { title: "Import Medications", fileResult: this.importedMeds }
    })

    // result is string, since fileReader returns string after parsing file
    dialogRef.afterClosed().subscribe((result: string) => {
      this.createMeds(result);
    })
  }

  /**
   * 
   * @param medListString string of the list of medications imported from a CSV
   * @description Function that is called when user imports medications via CSV.
   * Cleans and creates new medications based on the data.
   * Errors are put into the "importErrors" array.
   */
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

  /**
   * deleteAllMeds
   * 
   * @description Deletes all medications within the medication list from the backend.
   */
  deleteAllMeds() {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: "40%",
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