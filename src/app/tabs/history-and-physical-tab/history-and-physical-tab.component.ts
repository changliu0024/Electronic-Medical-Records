import { Component, Input, OnInit } from '@angular/core';

// code below from patient-dashboard.component.ts
import { Patient } from '../../types/patient.type';
import { PatientService } from 'src/app/services/patient.service';

import { PatientDashboardTabComponent } from 'src/app/pages/patient-dashboard/tab.component';
import { FileUploadDialogComponent } from 'src/app/shared/file-upload-dialog/file-upload-dialog.component';
import { HistoryAndPhysical } from 'src/app/types/hist-and-phys.type';
import { MatDialog } from '@angular/material/dialog';
import { PatientListDialogComponent } from 'src/app/pages/patient-list/patient-list-dialog/patient-list-dialog.component';
import { ConfirmationDialogComponent } from 'src/app/shared/confirmation-dialog/confirmation-dialog.component';
import { PatientDashboardStore } from 'src/app/pages/patient-dashboard/state/patient-dashboard.store';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-history-and-physical-tab',
  templateUrl: './history-and-physical-tab.component.html',
  styleUrls: ['./history-and-physical-tab.component.scss'],
})
export class PatientHistoryFormComponent extends PatientDashboardTabComponent implements OnInit {
  panelOpenState = false;
  histAndPhysForm = new HistoryAndPhysical();

  // Used for importing history and physical form
  importedPatientHistory: string[] = [];
  importErrors: string[] = [];

  patient: Patient = new Patient();

  constructor(
    patientStore: PatientDashboardStore,
    authService: AuthService,
    private patientService: PatientService,
    private dialog: MatDialog
  ) {
    super(patientStore, authService);
    this.patient$.subscribe((patient: Patient) => {
      this.patient = patient;
    });
  }

  ngOnInit(): void {
    super.ngOnInit();
  }

  createPatientHistory(patientHistoryList: string) {
    console.log(patientHistoryList);
    console.log('Create Patient History Test 1 - Load Data...Passed!');
    // Ignore first row, since first row is column headers
    let newPatientHistory = patientHistoryList.split('\r').slice(1);
    // element 0 is the MRN, and element 1 is the date of when the form was created
    // start at element 0 and remove the MRN and Date from the remaining array
    let mrn = newPatientHistory
      .splice(0, 2)[0]
      .split(',')
      .filter((x) => x != '')
      .map((x) => x.trim())[1]; // the 0th element is key "mrn" and element 1 is the value to "mrn"
    if (mrn == this.patient.id) {
      this.isLoading = true;
      console.log('Create Patient History Test 2 - Assign MRN and remove date...Passed!');

      // now, newPatientHistory should only have keys starting from "allergies"
      // get values from "values" column in .csv
      let histAndPhysVal: string[] = newPatientHistory.map(
        (string) => string.split(',').map((x) => x.trim())[1] // the value is element in position 1
      );

      let histAndPhysForm = new HistoryAndPhysical();
      console.log('Create Patient History Test 3 - created histAndPhysForm...Passed!');

      // assign values from .csv to attributes in the histAndPhysForm Object
      Object.keys(histAndPhysForm).forEach((key: string, index: number) => {
        histAndPhysForm[key] = histAndPhysVal[index];
      });
      console.log(histAndPhysForm);
      console.log('Create Patient History Test 4 - Mapped key-value pairs...Passed!');
      console.log(mrn);
      console.log('Create Patient History Test 5 - Retrieved MRN...Passed!');
      // turns the histAndPhysForm object into something that Firebase can understand when pushing to firebase
      let obj = JSON.parse(JSON.stringify(Object.assign({}, histAndPhysForm)));
      this.patientService.setPatient(mrn, { historyAndPhysical: obj }, 'patients'); // upload to firebase
      console.log('Create Patient History Test 6 - Pushing to firebase...Passed!');
      alert('Your history and physical form has been uploaded!');
      // Try to add data; if data is not valid, add to errors array
      this.stopLoading();
    } else {
      alert('MRN in the uploaded file does not match the current patient!');
    }

    // Display errors, if any
    if (this.importErrors.length > 0) {
      let errorString = this.importErrors.join('\n');
      console.error(
        'Could not import the following data:',
        errorString,
        '\nVerify that your file is correctly formatted and that no data is missing.'
      );
      // TODO: make this a dialog box
    }
  }

  openUploadPatientHistoryDialog() {
    this.importErrors = [];
    const dialogRef = this.dialog.open(FileUploadDialogComponent, {
      width: '500px',
      data: { title: 'Import History and Physical', fileResult: this.importedPatientHistory },
    });

    // result is string, since fileReader returns string after parsing file
    dialogRef.afterClosed().subscribe((result: string) => {
      this.createPatientHistory(result);
    });
  }
}
