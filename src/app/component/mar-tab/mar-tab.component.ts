import { Component, Inject, Input, OnInit, SimpleChange, ViewChild, ɵɵsetComponentScope } from '@angular/core';
import {MatDialog, MatDialogRef, MAT_DIALOG_DATA} from '@angular/material/dialog';
import { DxSchedulerModule, DxSchedulerComponent, 
  DxTemplateModule, DxAutocompleteModule } from 'devextreme-angular';
import { serverTimestamp, Timestamp } from 'firebase/firestore';

import { TabComponent } from 'src/app/shared/tab.component';
import { Appointment } from 'src/app/type/appointment.type';
import { Medication } from 'src/app/type/medication.type';
import { MedicationService } from 'src/app/services/medication.service';
import { Update } from 'src/app/type/update.type';
import { VerifyPatientDialog } from 'src/app/shared/verify-patient-dialog/verify-patient-dialog.component';

export interface DialogData {
  patientName: string;
  patientId: string;
  medId: string; 
}


@Component({
  selector: 'app-mar-tab',
  templateUrl: './mar-tab.component.html',
  styleUrls: ['./mar-tab.component.scss'],
})
export class MarTabComponent extends TabComponent implements OnInit {

  // currentDate is s|n|D because there will be compilation errors
  // if it is only Date. No idea why; maybe TypeScript issue?
  currentDate : string|number|Date = new Date();
  showCurrentTimeIndicator : boolean = true;
  shadeUntilCurrentTime : boolean = true;

  medications: Medication[] = [];

  @Input() apts: Appointment[] = [];
  @Input() userRole: string = "";
  @Input() patientName: string = ""
  @Input() patientId: string = ""; 

  // --- constructor from matdialogm, and devex tutorial
  constructor(public dialog: MatDialog,
    private medService: MedicationService){
    super();
  }

  // Get medications that will be used in the "Create Appointment" dialog
  ngOnInit(): void {
    this.medService.getMedications().subscribe(res => {
      this.medications = res.map(item => {
        let med = new Medication();
        let obj = { id: item.payload.doc.id, ...item.payload.doc.data() as object };
        Object.assign(med, obj)
        return med;
      })
    })

    // Format the Timestamp objects in each Appointment to Date objects
    this.apts.forEach((apt) => {
      apt.fromFirebase();
    })
  }

  overrideDefaultAdminPopup(event: any) {
    if (event.appointmentData) {  
      // Cancel the default popup that dx-scheduler creates
      event.cancel = true
      
      // Open custom dialog
      // this.openVerifyDialog(this.patientName, this.patientId, (event.appointmentData as Appointment).medId)
    }
  }

  overrideDefaultStudentPopup(aptEvent: any) {
    if (aptEvent.appointmentData) {  
      // Cancel the default popup that dx-scheduler creates
      aptEvent.cancel = true;
      
      // Open custom dialog
      this.openVerifyDialog(aptEvent, this.patientName, this.patientId, (aptEvent.appointmentData as Appointment).medId)
    }
  }

  openVerifyDialog(aptEvent: any, patientName: string, patientId: string, medId: string): void {
    const dialogRef = this.dialog.open(VerifyPatientDialog, {
      width: '250px',
      data: {patientName: patientName, patientId: patientId, medId: medId},
    });

    dialogRef.afterClosed().subscribe((administered: boolean) => {
      if(administered) {
        // Set 'administered' to true for the specific appointment; since we can access the
        // appointment directly, we will just set administered to true.
        (aptEvent.appointmentData as Appointment).medAdministered();
        // TODO: update firebase
      }
    });
  }

  updateMar(): void {
    // Merge vitals array with empty array - this triggers the
    //  ngOnChanges() in the emr-table component, since pushing to an
    //  array is not seen as a change by onChanges()
    this.apts = ([] as any[]).concat(this.apts);
    this.updatePatient("medApts", this.apts);
  }
  
  updatePatient(field: string, data: any[]): void {
    // Create new update object
    let update = new Update(field, data);

    // Reformat update to JSON
    update = JSON.parse(JSON.stringify(update))

    // Reformat datestrings in data to Timestamp
    update.data.forEach((apt: Appointment) => {
      console.log(apt)
      // apt.toFirebase();
    });

    console.log(update);

    // this.updatePatientEvent.emit(update);
  }

}
