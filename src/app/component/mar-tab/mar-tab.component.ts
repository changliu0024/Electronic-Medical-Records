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
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';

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

  isLoading = true;
  mode: ProgressSpinnerMode = 'indeterminate';
  value = 50;

  showCurrentTimeIndicator : boolean = true;
  shadeUntilCurrentTime : boolean = true;

  medications: Medication[] = [];

  // currentDate is s|n|D because there will be compilation errors
  // if it is only Date. No idea why; maybe TypeScript issue?
  @Input() currentDate : string|number|Date = new Date();
  @Input() apts: Appointment[] = [];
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

    // Format the Timestamp objects in each Appointment to Date objects
    this.apts.forEach((apt) => {
      apt.fromFirebase();
    })

    this.isLoading = false;
  }

  /**
   * repaint
   * 
   * Repaints the dx-scheduler so that the appointments render correctly.
   */
  repaint() {
    this.scheduler.instance.repaint();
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
    event.appointmentElement.style.backgroundColor = (event.appointmentData as Appointment).getBackgroundColor();  

    // Get medication name associated with ID
    let apt = event.appointmentData as Appointment
    let med = this.medications.filter((med) => med.getId() == apt.medId)[0] as Medication

    // Build appointment box HTML contents
    let title = med.name;

    let timeRange = this.getTimeRange(apt.startDate as Date, apt.endDate as Date);

    let innerHTML = "<div class=\"dx-item-content dx-scheduler-appointment-content\">" + 
                      "<div class=\"dx-scheduler-appointment-title\">" + title + "</div>" +
                      "<div class=\"dx-scheduler-appointment-content-details\">" +
                        "<div class=\"dx-scheduler-appointment-content-date\">" + timeRange + "</div>" +
                      "</div>" +
                    "</div>"

    if(med) {
      event.appointmentElement.innerHTML = innerHTML
    }
  }

  overrideDefaultAdminPopup(aptEvent: any) {
    let apt = aptEvent.appointmentData as Appointment;

    if (apt) {
      // Cancel the default popup that dx-scheduler creates
      aptEvent.cancel = true
      
      // Open custom dialog


      // this.openVerifyDialog(this.patientName, this.patientId, (event.appointmentData as Appointment).medId)
    }
  }

  overrideDefaultStudentPopup(aptEvent: any) {
    let apt = aptEvent.appointmentData as Appointment;

    if(apt) {  
      // Cancel the default popup that dx-scheduler creates
      aptEvent.cancel = true;
      
      // Open custom dialog if med hasn't been administered yet
      if(!apt.administered) {
        this.openVerifyDialog(aptEvent, this.patientName, this.patientId, apt.medId)
      }
    }
  }

  openVerifyDialog(aptEvent: any, patientName: string, patientId: string, medId: string): void {
    const dialogRef = this.dialog.open(VerifyPatientDialog, {
      width: '400px',
      data: {patientName: patientName, patientId: patientId, medId: medId},
    });

    dialogRef.afterClosed().subscribe((administered: boolean) => {
      if(administered) {
        // Set 'administered' to true for the specific appointment; since we can access the
        // appointment directly, we will just set administered to true.
        (aptEvent.appointmentData as Appointment).medAdministered();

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
    let updateApts = this.apts.map(x => Object.assign(new Appointment(), x));
    updateApts.forEach((apt: Appointment) => {
      apt.toFirebase();
    });

    // Create new update object
    let update = new Update("medApts", updateApts);

    // Reformat update to JSON
    update = JSON.parse(JSON.stringify(update))

    // Convert dates in JSON to Timestamps
    update.data.forEach((apt: any) => {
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

  get isAdmin(): boolean {
    return this.userRole == "admin" ? true : false;
  }

}
