import { Component, Inject, Input, OnInit, SimpleChange, ViewChild, ɵɵsetComponentScope } from '@angular/core';
import {MatDialog, MatDialogRef, MAT_DIALOG_DATA} from '@angular/material/dialog';
import { DxSchedulerModule, DxSchedulerComponent, 
  DxTemplateModule, DxAutocompleteModule } from 'devextreme-angular';
import { serverTimestamp, Timestamp } from 'firebase/firestore';

import { TabComponent } from 'src/app/shared/tab.component';
import { Order } from 'src/app/type/appointment.type';
import { Medication } from 'src/app/type/medication.type';
import { MedicationService } from 'src/app/services/medication.service';
import { Update } from 'src/app/type/update.type';
import { VerifyPatientDialog } from 'src/app/shared/verify-patient-dialog/verify-patient-dialog.component';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import { MarAdminDialogComponent } from 'src/app/shared/mar-admin-dialog/mar-admin-dialog.component';

export interface VerifyPatientDialogData {
  patientName: string;
  patientId: string;
  medId: string; 
}

export interface MarAdminDialogData {
  order: {
    medId: string, 
    medName: string, 
    dosage: string,
    order: string,
    signature: string,
    startDate: Date,
    endDate: Date,
    verified: boolean,
    administered: boolean,
    dateCreated: Timestamp
  }; 
}

@Component({
  selector: 'app-mar-tab',
  templateUrl: './mar-tab.component.html',
  styleUrls: ['./mar-tab.component.scss'],
})
export class MarTabComponent extends TabComponent implements OnInit {

  isLoading = true;
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;

  showCurrentTimeIndicator : boolean = true;
  shadeUntilCurrentTime : boolean = true;

  medications: Medication[] = [];
  aptsCopy: any[] = []; // array for passing appointment data into dx-scheduler

  // currentDate is s|n|D because there will be compilation errors
  // if it is only Date. No idea why; maybe TypeScript issue?
  @Input() currentDate : string|number|Date = new Date();
  @Input() apts: Order[] = [];
  @Input() userRole: string = "";
  @Input() patientName: string = ""
  @Input() patientId: string = ""; 

  @ViewChild(DxSchedulerComponent, {static: false}) scheduler!: DxSchedulerComponent;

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

    this.copyApts();

    this.isLoading = false;
  }

  /**
   * repaint
   * 
   * Repaints the dx-scheduler so that the appointments render correctly.
   */
  refresh() {
    this.copyApts();
    this.scheduler.instance.repaint();
  }

  /**
   * copyApts
   * 
   * Copies all medication orders from the array passed in to the MAR component
   * to a new array. This new array is passed to the dx-scheduler component.
   */
  copyApts() {
    // Format the Timestamp objects in each Appointment to Date objects
    this.aptsCopy = [];
    this.apts.forEach((apt) => {
      this.aptsCopy.push({
        medId: apt.medId,
        medName: apt.medName,
        dosage: apt.dosage,
        order: apt.order,
        signature: apt.signature,
        startDate: apt.startDate.toDate(),
        endDate: apt.endDate.toDate(),
        verified: apt.verified,
        administered: apt.administered,
        dateCreated: apt.dateCreated.toDate(),
      })
    })
  }
  
  /**
   * renderAppointment
   * 
   * @param event object containing information about the appointment that is being rendered, including
   *  the Appointment object and the appointment styling.
   * 
   * Sets the background color of the current appointment, and formats the subject line to contain
   * the medication name and time to administer.
   */
  renderAppointment(event: any) {
    // Set background color of appointment
    event.appointmentElement.style.backgroundColor = this.getBackgroundColor(event.appointmentData);  
  }

  overrideDefaultAdminPopup(aptEvent: any) {
    let apt = aptEvent.appointmentData as Order;

    if (apt) {
      // Cancel the default popup that dx-scheduler creates
      aptEvent.cancel = true
      
      // Open custom dialog
      this.openEditOrderDialog(aptEvent);
    }
  }

  openEditOrderDialog(aptEvent: any) {
    let order = aptEvent.appointmentData;
    console.log(order)
    const dialogRef = this.dialog.open(MarAdminDialogComponent, {
      width: '800px',
      data: {order: order},
    });

    dialogRef.afterClosed().subscribe((administered: boolean) => {
      // if(administered) {
      //   // Set 'administered' to true for the specific appointment; since we can access the
      //   // appointment directly, we will just set administered to true.
      //   aptData.administered = true;
      //   let actualApt = this.apts.find(apt => apt.medId == aptData.medId);
      //   if(actualApt) {
      //     actualApt.administered = true;
      //   }

      //   // Re-render the appointment to change color
      //   this.renderAppointment(aptEvent);

      //   // Update appointments in Firebase
      //   this.updateMar();
      // }
    });
  }

  /**
   * overrideDefaultStudentPopup
   * 
   * @param aptEvent object containing information about the appointment clicked on the dx-scheduler
   * 
   * Called if the current user is a student.
   * Cancels the default dx-scheduler popup and instead opens the VerifyPatientDialog component,
   * if the appointment has not yet been administered.
   */
  overrideDefaultStudentPopup(aptEvent: any) {
    let apt = aptEvent.appointmentData as Order;

    if(apt) {  
      // Cancel the default popup that dx-scheduler creates
      aptEvent.cancel = true;
      
      // Open custom dialog if med hasn't been administered yet
      if(!apt.administered) {
        this.openVerifyDialog(aptEvent, this.patientName, this.patientId, apt.medId)
      }
    }
  }

  /**
   * 
   * @param aptEvent object containing information about the appointment clicked on the dx-scheduler
   * @param patientName Name of the current patient
   * @param patientId ID of the current patient
   * @param medId ID of the medication that is to be administered
   */
  openVerifyDialog(aptEvent: any, patientName: string, patientId: string, medId: string): void {
    let aptData = aptEvent.appointmentData;
    const dialogRef = this.dialog.open(VerifyPatientDialog, {
      width: '400px',
      data: {patientName: patientName, patientId: patientId, medId: medId},
    });

    dialogRef.afterClosed().subscribe((administered: boolean) => {
      if(administered) {
        // Set 'administered' to true for the specific appointment; since we can access the
        // appointment directly, we will just set administered to true.
        aptData.administered = true;
        let actualApt = this.apts.find(apt => apt.medId == aptData.medId);
        if(actualApt) {
          actualApt.administered = true;
        }

        // Re-render the appointment to change color
        this.renderAppointment(aptEvent);

        // Update appointments in Firebase
        this.updateMar();
      }
    });
  }

  updateMar(): void {
    // Reformat dates in data to Timestamp; create a copy to work separately
    // from the dx-scheduler
    let updateApts = this.apts.map(x => Object.assign(new Order(), x));

    // Create new update object
    let update = new Update("providerOrders", updateApts);

    // Reformat update to JSON
    update = JSON.parse(JSON.stringify(update))

    // Convert dates in JSON to Timestamps
    update.data.forEach((apt: any) => {
      apt.dateCreated = Timestamp.fromMillis(apt.dateCreated.seconds * 1000)
      apt.startDate = Timestamp.fromMillis(apt.startDate.seconds * 1000);
      apt.endDate = Timestamp.fromMillis(apt.endDate.seconds * 1000);
    });

    this.updatePatientEvent.emit(update);
  }

  getTimeRange(start: Date, end: Date): string {
    let extraZeroStart = start.getMinutes() < 10 ? "0" : "";
    let extraZeroEnd = end.getMinutes() < 10 ? "0" : "";
    return start.getHours() + ":" + extraZeroStart + start.getMinutes() + " - " +
                      end.getHours() + ":" + extraZeroEnd + end.getMinutes()
  }

  /**
   * 
   * @param apt Order object
   * @returns hex code of "administered"/"not administered" color
   */
  getBackgroundColor(apt: any) {
    if(apt.administered) {
      return "#999999"
    }
    return "#3F51B5"
  }

  toOrder(aptData: any) {
    return new Order(
      aptData.medId,
      aptData.medName,
      aptData.dosage,
      aptData.order,
      aptData.signature,
      aptData.startDate,
      aptData.endDate,
      aptData.verified,
      aptData.administered,
      aptData.dateCreated
    )
  }

  /**
   * isAdmin
   * 
   * @returns whether or not current user has admin role
   */
  get isAdmin(): boolean {
    return this.userRole == "admin" ? true : false;
  }

}
