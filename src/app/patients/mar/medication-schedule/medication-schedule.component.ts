import { Component, OnInit, ViewChild } from '@angular/core';
import { ERROR, HOUR24_TIME_CONFIG } from 'src/app/global';
import { DxSchedulerComponent } from 'devextreme-angular';
import { DialogService } from 'primeng/dynamicdialog';
import { ProviderOrder } from 'src/app/shared/models/provider-order.model';
import { PatientDashboardStore } from 'src/app/patients/state/dashboard-page.store';
import { AdministrationScheduleComponent } from '../administration-schedule/administration-schedule.component';
import { ToastService } from 'src/app/shared/services/toast.service';

export interface MedicationScheduleOrder {
  id: string;
  medId: string;

  // Used to display info in the order tooltip
  medName: string;
  route: string;
  quantityGiven: number;
  quantity: number;

  // Used by the dx-scheduler to render the order's box
  startDate: Date;
  endDate: Date;

  // Used to display the start and end times of the order within the order box
  startTimeString: string;
  endTimeString: string;
}

@Component({
  selector: 'app-medication-schedule',
  templateUrl: './medication-schedule.component.html',
  styleUrls: ['./medication-schedule.component.scss'],
  providers: [DialogService],
})
export class MedicationScheduleComponent extends AdministrationScheduleComponent implements OnInit {
  @ViewChild('scheduler', { static: true }) scheduler!: DxSchedulerComponent;

  /**
   * The Medication object property to use in each appointment's subject line.
   * This line appears at the top of each appointment box.
   */
  textExpr: string = 'medName';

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
  currentDate: string | number | Date = new Date();

  displayedOrders: object[] = [];

  constructor(
    patientStore: PatientDashboardStore,
    dialogService: DialogService,
    private toastService: ToastService
  ) {
    super(patientStore, dialogService);

    this.patient$.subscribe((patient) => {
      this.orders = patient.providerOrders.filter((order) => order.isScheduled);
      this.displayedOrders = this.getDisplayedOrders();
    });
  }

  ngOnInit(): void {}

  /**
   * Converts ProviderOrder objects into objects that can be passed into the dx-scheduler.
   */
  getDisplayedOrders(): MedicationScheduleOrder[] {
    return this.orders.map((order: ProviderOrder) => {
      return {
        id: order.id,
        medId: order.medId,
        medName: order.medName,
        route: order.route,
        quantityGiven: order.quantityGiven,
        quantity: order.quantity,
        startDate: order.startDate?.toDate(),
        endDate: order.endDate?.toDate(),
        startTimeString: order.startTimeString,
        endTimeString: order.endTimeString,
      } as MedicationScheduleOrder;
    });
  }

  /**
   * Repaints the dx-scheduler so that the appointments render correctly.
   */
  refresh() {
    this.scheduler.instance.repaint();
  }

  /**
   * Sets the background color of the current appointment, and formats the subject line to contain
   * the medication name and time to administer.
   *
   * @param event object containing information about the appointment that is being rendered, including
   *  the Appointment object and the appointment styling.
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
   * Cancels the default dx-scheduler popup and instead opens the AdministerMedDialog component.
   *
   * @param orderEvent object containing information about the appointment clicked on the dx-scheduler
   */
  overrideDefaultPopup(orderEvent: any) {
    let displayedOrder = orderEvent.appointmentData;

    if (displayedOrder) {
      // Cancel the default popup that dx-scheduler creates
      orderEvent.cancel = true;

      // TODO: check with nursing profs if clickable after max qty administered
      // if(!apt.administered) {
      // let med = new Order();
      // Object.assign(med, apt)
      // this.openVerifyDialog(aptEvent, this.patientName, this.patientId, med);
      // }

      // Retrieve the actual order from the orders array
      let order = this.orders.find((o: ProviderOrder) => o.id === displayedOrder.id);
      if (order) {
        // Open custom dialog regardless of whether med has/hasn't been administered
        this.openAdministerMedDialog(order);
      } else {
        this.toastService.clear();
        this.toastService.addOne({
          severity: ERROR,
          summary: 'Error',
          detail: `Unable to open order ${displayedOrder.id}!`,
        });
      }
    }
  }

  /**
   * @param order Order object
   * @returns hex code of "administered"/"not administered" color
   */
  getBackgroundColor(order: any) {
    if (order.quantityGiven >= order.quantity) {
      return '#999999';
    }
    return '#3F51B5';
  }
}
