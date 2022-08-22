import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PageComponent } from 'src/app/shared/page.component';
import { FileUploadDialogComponent } from 'src/app/shared/file-upload-dialog/file-upload-dialog.component';
import { MedDialogComponent } from 'src/app/pages/medication-list/med-dialog/med-dialog.component';
import { Medication } from 'src/app/types/medication.type';
import { ActionName, TableAction, TableEvent } from 'src/app/types/table-action.enum';
import { TableColumn } from 'src/app/types/table-column.type';
import { MedicationService } from 'src/app/services/medication.service';

// To download barcodes
import * as JsBarcode from 'jsbarcode';
import { saveAs } from 'file-saver';
import { jsPDF } from 'jspdf';
import { UserService } from 'src/app/services/user.service';
import { Subscription } from 'rxjs';
import { LoginDialogComponent } from 'src/app/shared/login-dialog/login-dialog.component';
import {
  BARCODE_ERROR_DOWNLOAD,
  BARCODE_PDF_NAME,
  BARCODE_SUFFIX,
  ACTION_DELETE,
  ACTION_DOWNLOAD_BARCODE,
  ACTION_EDIT,
  invalidActionErrorSuffix,
} from 'src/app/global';
import { Table } from 'primeng/table';

/**
 * The page that fetches all medications from the backend and displays them in a table.
 * The Medication List page also handles the creation of dialogs that are used to create,
 * update, delete, and import medications.
 */
@Component({
  selector: 'app-medication-list',
  templateUrl: './medication-list.component.html',
  styleUrls: ['./medication-list.component.scss'],
})
export class MedicationListComponent extends PageComponent implements OnInit {
  /**
   * List containing all Medication objects.
   */
  medications: Medication[] = [];

  /**
   * List containing only the IDs for all medications.
   */
  ids: string[] = [];

  /**
   * Subscription to the MedicationsService.
   */
  medicationsSub?: Subscription;

  /**
   * String that stores the Medication information of a parsed CSV file.
   * The string is parsed line-by-line to create put each medication's
   * information in a Medication object.
   */
  private importedMeds: string = '';

  /**
   * Columns to show up in the Medication table.
   */
  private importErrors: string[] = [];

  /**
   * Local variable representation of ActionName enumeration.
   * Allows us to use the enumeration in the template file.
   * */
  action = ActionName;

  /**
   * Columns to show up in the Medication table.
   */
  columns: TableColumn[] = [
    new TableColumn('Name', 'name', (element: Medication) => element.getName()),
    new TableColumn('ID', 'id', (element: Medication) => element.getId()),
    new TableColumn('Routes', 'routes', (element: Medication) => element.getRoutesAsCSV()),
  ];

  /**
   * Actions to show up in the Medication table's row buttons.
   */
  actions: TableAction[] = [
    new TableAction(ACTION_DOWNLOAD_BARCODE, 'get_app'),
    new TableAction(ACTION_EDIT, 'edit'),
    new TableAction(ACTION_DELETE, 'delete'),
  ];

  /**
   * The PrimeNG table HTML element.
   */
  @ViewChild('medTable') medTable: Table | undefined;

  /**
   * The fields to filter the table by when using the search bar.
   */
  globalFilterFields: string[] = ['name', 'id', 'routes'];

  constructor(private medService: MedicationService, userService: UserService, public dialog: MatDialog) {
    super(userService);
  }

  /**
   * Calls function to load medications.
   */
  ngOnInit(): void {
    super.ngOnInit();
    this.getMedications();
  }

  /**
   * Unsubscribe from all active subscriptions.
   */
  ngOnDestroy(): void {
    this.medicationsSub?.unsubscribe();
  }

  /**
   * Gets all objects from the "medications" collection in Firestore and converts
   * them into Medication objects. Sorts the medications by name and assigns the
   * 'ids' property an array of medication ids (for use in the dialog form validation).
   */
  getMedications(): void {
    this.medicationsSub = this.medService.getMedications().subscribe((actionArray) => {
      this.medications = actionArray.map((item) => {
        let med = new Medication();
        let obj = { id: item.payload.doc.id, ...(item.payload.doc.data() as object) };
        Object.assign(med, obj);
        return med;
      });
      // Sort medications by name
      this.medications.sort((a, b) => a.name.localeCompare(b.name));

      this.ids = this.medications.map((med) => med.id);

      this.stopLoading();
    });
  }

  /**
   * Filters the data in the table based on the text in the search field
   * HTML input element. The data is filtered based on whether the any
   * of the fields in the globalFilterFields array contain the text.
   *
   * @param target The search field HTML input element.
   */
  applyGlobalFilter(target: EventTarget | null) {
    if (target) {
      this.medTable?.filterGlobal((target as HTMLInputElement).value, 'contains');
    }
  }

  /**
   * Interprets the event passed by the user clicking a button in the table.
   * Essentially, it calls a specific function based on the button pressed.
   *
   * @param event Specifies the action to carry out and the Medication object to act upon.
   */
  handleAction(event?: TableEvent) {
    if (event?.action.name == ACTION_DOWNLOAD_BARCODE) {
      this.downloadBarcode(event.data as Medication);
    } else {
      this.openMedDialog(event);
    }
  }

  /**
   * Creates a hidden HTMLCanvasElement that contains the barcode image.
   *
   * @param med
   * @returns HTMLCanvasElement of the generated barcode
   *
   */
  generateHTMLCanvasElement(med: Medication): HTMLCanvasElement {
    JsBarcode('#barcode', med.getId(), {
      width: 1,
      height: 40,
    });

    // Reference: https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob
    return document.getElementById('barcode') as HTMLCanvasElement;
  }

  /**
   * Saves a PNG of the specified medication's barcode to the user's Downloads folder.
   *
   * @param med Medication to download barcode for
   */
  public downloadBarcode(med: Medication) {
    let barcode = this.generateHTMLCanvasElement(med);
    barcode.toBlob((blob) => {
      if (blob) {
        saveAs(blob, med.getId() + BARCODE_SUFFIX);
      } else {
        console.log(BARCODE_ERROR_DOWNLOAD);
      }
    });
  }

  /**
   * Downloads all barcodes in the medication list into a PDF.
   * Reference: https://github.com/parallax/jsPDF.
   */
  public downloadAllBarcodes() {
    const pdf = new jsPDF(); // create PDF object
    let pageHeight = pdf.internal.pageSize.height; // get default page height (in mm)
    let x = 10; // barcodes will all be 10mm to the right of the page
    let y = 10; // starting point of page will be 10mm from the top edge
    this.medications.forEach((med) => {
      let barcode = this.generateHTMLCanvasElement(med); // generate barcode for each medication
      let w = barcode.width / 4; // since barcodes tend to be large, scale by
      let h = barcode.height / 4; //  1/4 of original size

      // Check if the barcode will go off the page; if so, add a new page
      if (y + h >= pageHeight) {
        pdf.addPage();
        y = 10; // Restart height position
      }

      pdf.addImage(barcode, 'png', x, y, w, h);
      y += h + 10; // will make the next barcode 10mm below the current one
    });

    // Save the PDF to the user's downloads folder.
    pdf.save(BARCODE_PDF_NAME);
  }

  /**
   * Opens a MedDialogComponent. Passes a TableEvent object as data to the dialog.
   * The TableEvent object contains:
   *    (1) a TableAction object, and
   *    (2) an object containing a Medication object and an array of all existing medication IDs.
   * The array of IDs is used in the "Add" action to check an inputted medication ID
   * against currently existing medication IDs. This is to ensure the admin does not
   * enter an aleady-existing medication ID.
   * After the dialog is closed, executes a REST operation on the current medication
   * based on what action was selected.
   *
   * @param event Specifies the action to carry out and the Medication object to act upon.
   */
  public openMedDialog(event?: TableEvent) {
    // If event was not specified, assume action is an "Add medication"
    if (!event) {
      // Create new TableEvent for "Add medication" operation
      // Pass a new medication and the list of IDs for validation
      event = new TableEvent(new TableAction('Add', 'add'), { medication: new Medication(), ids: this.ids });
    }
    // If the event is specified (edit or delete), don't pass any ids since
    // they are not needed
    else {
      event.data = { medication: event.data, ids: [] };
    }

    // Open dialog
    const dialogRef = this.dialog.open(MedDialogComponent, {
      data: event,
    });

    // Execute REST operations based on action
    dialogRef.afterClosed().subscribe((med: Medication) => {
      if (med) {
        switch (event?.action.name) {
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
            this.medService.deleteMedication(med.getId());
            break;
          }
          default: {
            console.log(event?.action.name, invalidActionErrorSuffix);
          }
        }
      }
    });
  }

  /**
   * Opens a FileUploadDialogComponent for the user to upload a CSV.
   */
  openImportMedDialog() {
    this.importErrors = [];
    const dialogRef = this.dialog.open(FileUploadDialogComponent, {
      height: '40%',
      width: '60%',
      data: { title: 'Import Medications', fileResult: this.importedMeds },
    });

    // result is string, since fileReader returns string after parsing file
    dialogRef.afterClosed().subscribe((result: string) => {
      this.createMeds(result);
    });
  }

  /**
   * Function that is called when the user imports medications via CSV.
   * Cleans and creates new medications based on the data.
   * Errors are put into the "importErrors" array.
   *
   * @param medListString string of the list of medications imported from a CSV
   */
  createMeds(medListString: string) {
    // Ignore first row, since first row is column headers
    let newMeds = medListString.split('\r').slice(1);
    this.isLoading = true;
    newMeds.forEach((medString) => {
      // Try to add data; if data is not valid, add to errors array
      try {
        let medParams = medString
          .split(',')
          .filter((x) => x != '')
          .map((x) => x.trim());
        let routes = medParams[1].split('/').sort((a, b) => a.localeCompare(b));

        // Parameter order: id, name, route
        let med = new Medication(medParams[2], medParams[0], routes);
        this.medService.createMedication(med);
      } catch (e) {
        this.importErrors.push(medString);
      }
    });

    this.stopLoading();

    // Display errors, if any
    if (this.importErrors.length > 0) {
      let errorString = this.importErrors.join('\n');
      console.error(
        'Could not import the following data:\n',
        errorString,
        '\nVerify that your file is correctly formatted and that no data is missing.'
      );
      // TODO: make this a dialog box
    }
  }

  /**
   * Deletes all medications within the medication list from the backend.
   */
  deleteAllMeds() {
    const dialogRef = this.dialog.open(LoginDialogComponent, {
      data: {
        title: 'Delete All Medications',
        prompt:
          'Are you sure you want to delete all medications? Enter your password to verify you would like to do so.',
        verifyButtonLabel: 'Delete All Medications',
      },
    });

    // result is string, since fileReader returns string after parsing file
    dialogRef.afterClosed().subscribe((deleteMeds: boolean) => {
      if (deleteMeds && this.medications.length > 0) {
        console.log('Deleting meds!');
        this.startLoading();
        this.medications.forEach((med) => {
          this.medService.deleteMedication(med.id);
        });
        this.stopLoading();
      }
    });
  }
}
