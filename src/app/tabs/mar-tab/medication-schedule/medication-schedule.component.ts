import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { HOUR24_TIME_CONFIG, PROVIDER_ORDERS_FIELD } from 'src/app/global';
import { DxSchedulerComponent } from 'devextreme-angular';
import { AdministerMedDialogComponent } from '../administer-med-dialog/administer-med-dialog.component';
import { Timestamp } from 'firebase/firestore';
import { Update } from 'src/app/types/update.type';
import { DialogService } from 'primeng/dynamicdialog';
import { PatientService } from 'src/app/shared/services/patient.service';
import { ActivatedRoute } from '@angular/router';
import { ProviderOrder } from 'src/app/types/provider-order.type';
import { PatientDashboardStore } from 'src/app/pages/patient-dashboard/state/patient-dashboard.store';
import { Observable } from 'rxjs';
import { Patient } from 'src/app/types/patient.type';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-medication-schedule',
  templateUrl: './medication-schedule.component.html',
  styleUrls: ['./medication-schedule.component.scss'],
  providers: [DialogService],
})
export class MedicationScheduleComponent implements OnInit {
  @ViewChild(DxSchedulerComponent, { static: false }) scheduler!: DxSchedulerComponent;
  patient$: Observable<Patient>;
  orders: ProviderOrder[] = [];
  patientId: string = '';
  patientName: string = '';

  /**
   * The Medication object property to use in each appointment's subject line.
   * This line appears at the top of each appointment box.
   */
  textExpr: string = 'medName';

  /**
   * The text to display above the first hour of the scheduler to indicate an
   * order is PRN ('as needed').
   */
  allDayExpr: string = 'prn';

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
  views: string[] = ['day', 'week', 'month'];

  /**
   * The default view of the scheduler. Either 'day' or 'week'.
   */
  currentView: string = 'week';

  /**
   * The format of the time labels on the scheduler.
   */
  timeCellTemplate = function (e: any) {
    return new Date(e.date).toLocaleString([], HOUR24_TIME_CONFIG);
  };

  /**
   * Specifies that the current day/time will be marked on the scheduler.
   */
  showCurrentTimeIndicator: boolean = true;

  /**
   * Specifies that the scheduler will be shaded a darker gray at all times
   * before the current day/time.
   */
  shadeUntilCurrentTime: boolean = true;

  // currentDate is s|n|D because there will be compilation errors
  // if it is only Date. No idea why; maybe TypeScript issue?
  // @Input() currentDate: string | number | Date = new Date();
  furrentDate: string | number | Date = new Date();

  collection: string = '';

  constructor(
    private route: ActivatedRoute,
    private patientStore: PatientDashboardStore,
    public dialogService: DialogService,
    private patientService: PatientService
  ) {
    const col = this.route.snapshot.paramMap.get('collection');
    this.collection = col ? col : '';

    this.patient$ = this.patientStore.patient$.pipe(takeUntil(patientStore.destroy$));
  }

  ngOnInit(): void {
    this.patient$.subscribe((patient) => {
      this.orders = patient.providerOrders;
    });
  }

  /**
   * repaint
   *
   * Repaints the dx-scheduler so that the appointments render correctly.
   */
  refresh() {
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
    event.appointmentElement.style.backgroundColor = this.getBackgroundColor(event.appointmentData);

    // Specify that scheduler should show tooltip when user hovers over appointment
    var el = event.appointmentElement;
    el.onmouseenter = function () {
      event.component.showAppointmentTooltip(
        event.appointmentData,
        event.appointmentElement,
        event.targetedAppointmentData
      );
    };
    el.onmouseleave = function () {
      event.component.hideAppointmentTooltip();
    };
  }

  /**
   * overrideDefaultPopup
   *
   * @param orderEvent object containing information about the appointment clicked on the dx-scheduler
   *
   * Cancels the default dx-scheduler popup and instead opens the AdministerMedDialog component,
   * if the appointment has not yet been administered.
   */
  overrideDefaultPopup(orderEvent: any) {
    let order = orderEvent.appointmentData as ProviderOrder;

    if (order) {
      // Cancel the default popup that dx-scheduler creates
      orderEvent.cancel = true;

      // TODO: check with nursing profs if clickable after max qty administered
      // if(!apt.administered) {
      // let med = new Order();
      // Object.assign(med, apt)
      // this.openVerifyDialog(aptEvent, this.patientName, this.patientId, med);
      // }

      // Open custom dialog regardless of whether med has/hasn't been administered
      let med = new ProviderOrder();
      Object.assign(med, order);
      this.openAdministerMedicationDialog(orderEvent, this.patientName, this.patientId, med);
    }
  }

  /**
   *
   * @param orderEvent object containing information about the appointment clicked on the dx-scheduler
   * @param patientName Name of the current patient
   * @param patientId ID of the current patient
   * @param med order object that is to be administered
   */
  openAdministerMedicationDialog(orderEvent: any, patientName: string, patientId: string, med: ProviderOrder): void {
    let orderData = orderEvent.appointmentData;
    const dialogRef = this.dialogService.open(AdministerMedDialogComponent, {
      data: { patientName: patientName, patientId: patientId, med: med },
      width: '50%',
    });

    dialogRef.onClose.subscribe((order: ProviderOrder) => {
      let actualOrder = this.orders.find((order) => order.id == orderData.id);
      // If appointment has been administered, set the actual appointment to be administered
      if (actualOrder) {
        // Update local appointment data
        orderData.quantityGiven = order.quantityGiven;

        // Update appointment data to send to backend
        actualOrder.quantityGiven = order.quantityGiven;
      }

      // Re-render the appointment to change color
      this.renderAppointment(orderEvent);

      // Update appointments in Firebase
      this.updateMar();
    });
  }

  updateMar(): void {
    // Reformat dates in data to Timestamp; create a copy to work separately
    // from the dx-scheduler
    let updatedOrders = this.orders.map((x) => Object.assign(new ProviderOrder(), x));

    // Reformat update to JSON
    updatedOrders = JSON.parse(JSON.stringify(updatedOrders));

    // Convert dates in JSON to Timestamps
    updatedOrders.forEach((order: any) => {
      order.dateCreated = Timestamp.fromMillis(order.dateCreated.seconds * 1000);
      order.startDate = Timestamp.fromMillis(order.startDate.seconds * 1000);
      order.endDate = Timestamp.fromMillis(order.endDate.seconds * 1000);
    });

    // this.patientService.updateField(this.patientId, SCHEDULED_ORDERS_FIELD, updatedOrders, this.collection);
  }

  /**
   * @param order Order object
   * @returns hex code of "administered"/"not administered" color
   */
  getBackgroundColor(order: any) {
    if (order.administered) {
      return '#999999';
    }
    return '#3F51B5';
  }
}
