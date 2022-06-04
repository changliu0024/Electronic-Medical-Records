import { Component, Input, OnInit, ViewChild } from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import { DxSchedulerModule, DxSchedulerComponent, 
  DxTemplateModule, DxAutocompleteModule } from 'devextreme-angular';
import { Timestamp } from 'firebase/firestore';
import { AdministerMedDialogComponent } from 'src/app/shared/administer-med-dialog/administer-med-dialog.component';
import { TabComponent } from 'src/app/shared/tab.component';
import { MAROrder, ProviderOrder } from 'src/app/types/order.type';
import { Update } from 'src/app/types/update.type';

import { UserService } from 'src/app/services/user.service';
import { hour24TimeOptions } from 'src/app/global';

@Component({
  selector: 'app-mar-tab',
  templateUrl: './mar-tab.component.html',
  styleUrls: ['./mar-tab.component.scss'],
})
export class MarTabComponent extends TabComponent implements OnInit {
  
  /**
   * Flag indicating if the user has scanned the barcode of the patient.
   * This is set to true if the user is an admin.
   */
  isVerified: boolean;

  /**
   * The current patient's MRN.
   */
  wristbandId: string = "";

  /**
   * Error message to display if the user scans the incorrect patient's wristband.
   */
  error: string = "";

  // dx-scheduler Configurations

  /**
   * The Medication object property to use in each appointment's subject line.
   * This line appears at the top of each appointment box.
   */
  textExpr: string = 'medName';

  /**
   * The text to display above the first hour of the scheduler to indicate an
   * order is PRN ('as needed').
   */
  allDayExpr: string = 'PRN';

  /**
   * The Medication object property to use to define the start of an appointment.
   */
  startDateExpr: string = 'startDate';

  /**
   * The Medication object property to use to define the end of an appointment.
   */
  endDateExpr: string = 'endDate';

  /**
   * The hour (out of 24) to start each day on.
   */
  startDayHour: number = 7;

  /**
   * The hour (out of 24) to end each day on.
   */
  endDayHour: number = 20;

  /**
   * The different views that can be displayed on the scheduler.
   */
  views: string[] = ['day', 'week', 'month']

  /**
   * The default view of the scheduler. Either 'day' or 'week'.
   */
  currentView: string = 'week';

  /**
   * The format of the time labels on the scheduler.
   */
  timeCellTemplate = function(e: any){
    return new Date(e.date).toLocaleString([], hour24TimeOptions);  
  }

  /**
   * Specifies that the current day/time will be marked on the scheduler.
   */
  showCurrentTimeIndicator: boolean = true;

  /**
   * Specifies that the scheduler will be shaded a darker gray at all times
   * before the current day/time.
   */
  shadeUntilCurrentTime: boolean = true;

  /**
   * Array for passing appointment data into the dx-scheduler. We need a copy that contains
   * Date objects instead of Timestamp objects, since the dx-scheduler doesn't work with
   * Timestamps. We copy the appointments each time the user enters the MAR tab.
   * 
   * This array is not used in the backend. It is merely used to display all Orders
   * in the scheduler.
   */
  aptsCopy: any[] = [];

  // currentDate is s|n|D because there will be compilation errors
  // if it is only Date. No idea why; maybe TypeScript issue?
  @Input() currentDate : string|number|Date = new Date();

  /**
   * ProviderOrder array from the parent component (patient-dashboard) that will be translated
   * into an array of MAROrders for compatibility with the dx-scheduler.
   */
  @Input() apts: ProviderOrder[] = [];
  @Input() patientName: string = ""
  @Input() patientId: string = "";

  @ViewChild(DxSchedulerComponent, {static: false}) scheduler!: DxSchedulerComponent;

  constructor(public dialog: MatDialog,
    private userSerivce: UserService){
    super();
    this.isVerified = this.userSerivce.isCurrentUserAdmin;
  }

  ngOnInit(): void {
    this.copyApts();
    this.stopLoading();
  }

  /**
   * repaint
   * 
   * Repaints the dx-scheduler so that the appointments render correctly.
   */
  refresh() {
    if(this.isVerified) {
      this.copyApts();
      this.scheduler.instance.repaint();
    }
  }

  verify() {
    this.isVerified = this.patientId == this.wristbandId;
    if(!this.isVerified) {
      alert("Wristband ID does not match patient ID!")
    }
  }

  /**
   * Copies all ProviderOrder objects from the array passed in to the MAR component
   * to a new array of MAROrder objects. 
   * This new array is passed to the dx-scheduler component.
   */
  copyApts() {
    // Format the Timestamp objects in each Appointment to Date objects
    this.aptsCopy = [];

    this.apts.forEach((apt) => {
      const start = new Date(apt.startDate.seconds * 1000);
      const end = new Date(apt.endDate.seconds * 1000);

      this.aptsCopy.push(
        new MAROrder(
          apt.id, 
          apt.medId, 
          apt.medName, 
          apt.route, 
          apt.dosage, 
          apt.quantity, 
          apt.quantityGiven,
          apt.order,
          apt.signature,
          start,
          end,
          apt.dateCreated
        )
      )

      this.aptsCopy.push({
        id: apt.id,
        medId: apt.medId,
        medName: apt.medName,
        route: apt.route,
        dosage: apt.dosage,
        quantity: apt.quantity,
        quantityGiven: apt.quantityGiven,
        order: apt.order,
        signature: apt.signature,
        startDate: start,
        endDate: end,
        startTimeString: this.getTimeString(start),    // used for displaying start date on appointment box
        endTimeString: this.getTimeString(end),        // used for displaying end date on appointment box      
        administered: apt.administered,
        dateCreated: new Date(apt.dateCreated.seconds * 1000),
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

    // Specify that scheduler should show tooltip when user hovers over appointment
    var el = event.appointmentElement;  
    el.onmouseenter = function(){  
      event.component.showAppointmentTooltip(event.appointmentData, event.appointmentElement, event.targetedAppointmentData);  
    };  
    el.onmouseleave = function(){  
      event.component.hideAppointmentTooltip();  
    };  
  }

  /**
   * overrideDefaultPopup
   * 
   * @param aptEvent object containing information about the appointment clicked on the dx-scheduler
   * 
   * Cancels the default dx-scheduler popup and instead opens the VerifyPatientDialog component,
   * if the appointment has not yet been administered.
   */
  overrideDefaultPopup(aptEvent: any) {
    let apt = aptEvent.appointmentData as MAROrder;

    if(apt) {  
      // Cancel the default popup that dx-scheduler creates
      aptEvent.cancel = true;
      
      // TODO: check with nursing profs if clickable after max qty administered
      // if(!apt.administered) {
      // let med = new Order();
      // Object.assign(med, apt)
      // this.openVerifyDialog(aptEvent, this.patientName, this.patientId, med);
      // }

      // Delete the 

      // Open custom dialog regardless of whether med has/hasn't been administered
      let med = new MAROrder();
      Object.assign(med, apt)
      this.openVerifyDialog(aptEvent, this.patientName, this.patientId, med);
    }
  }

  /**
   * 
   * @param aptEvent object containing information about the appointment clicked on the dx-scheduler
   * @param patientName Name of the current patient
   * @param patientId ID of the current patient
   * @param med order object that is to be administered
   */
  openVerifyDialog(aptEvent: any, patientName: string, patientId: string, med: MAROrder): void {
    let aptData = aptEvent.appointmentData;
    const dialogRef = this.dialog.open(AdministerMedDialogComponent, {
      width: '50%',
      data: {patientName: patientName, patientId: patientId, med: med},
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((order: MAROrder) => {
      let actualApt = this.apts.find(apt => apt.id == aptData.id);
      // If appointment has been administered, set the actual appointment to be administered
      if(actualApt) {
        // Update local appointment data
        aptData.quantity = order.quantity;
        aptData.quantityGiven = order.quantityGiven;

        // Update appointment data to send to backend
        actualApt.quantity = order.quantity;
        actualApt.quantityGiven = order.quantityGiven;
      }

      // Re-render the appointment to change color
      this.renderAppointment(aptEvent);

      // Update appointments in Firebase
      this.updateMar();
    });
  }

  updateMar(): void {
    // Reformat dates in data to Timestamp; create a copy to work separately
    // from the dx-scheduler
    let updateApts = this.apts.map(x => Object.assign(new ProviderOrder(), x));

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

  /**
   * @param apt Order object
   * @returns hex code of "administered"/"not administered" color
   */
  getBackgroundColor(apt: any) {
    if(apt.administered) {
      return "#999999"
    }
    return "#3F51B5"
  }

  /**
   * @returns whether or not current user has admin role
   */
  get isAdmin(): boolean {
    return this.userSerivce.isCurrentUserAdmin;
  }

}
