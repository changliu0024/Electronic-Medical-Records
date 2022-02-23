import { Injectable } from '@angular/core';
import { Timestamp } from 'firebase/firestore';

// -------------------------------- start for the MAR ------------------------------

// TODO: For scrummbag to move to interface file (he said he'll make it later)
export class Appointment {
  // for an explanation of the ! after the variable name, see here:
  // https://stackoverflow.com/questions/49699067/property-has-no-initializer-and-is-not-definitely-assigned-in-the-construc
  medID: string;
  startDate: Timestamp;
  endDate: Timestamp;
  // commented out because we don't need a 
  // dayLong property for med administration
  // dayLong?: boolean; 
  recurrence?: string;
  constructor(medID?: string, startDate?: Timestamp, endDate?: Timestamp) {
    this.medID = medID ? medID : "";
    this.startDate = startDate ? startDate : Timestamp.fromDate(new Date());
    this.endDate = endDate ? endDate : Timestamp.fromDate(new Date());
  }
}

export const appointments: Appointment[] = [
  {
      medID: "Install New Database",
      startDate: Timestamp.fromDate(new Date("2021-05-23T08:45:00.000Z")),
      endDate: Timestamp.fromDate(new Date("2021-05-23T09:45:00.000Z"))
  }, {
      medID: "Create New Online Marketing Strategy",
      startDate: Timestamp.fromDate(new Date("2021-05-24T09:00:00.000Z")),
      endDate: Timestamp.fromDate(new Date("2021-05-24T11:00:00.000Z"))
  }, {
      medID: "Upgrade Personal Computers",
      startDate: Timestamp.fromDate(new Date("2021-05-25T10:15:00.000Z")),
      endDate: Timestamp.fromDate(new Date("2021-05-25T13:30:00.000Z"))
  }, {
      medID: "Customer Workshop",
      startDate: Timestamp.fromDate(new Date("2021-05-26T08:00:00.000Z")),
      endDate: Timestamp.fromDate(new Date("2021-05-26T10:00:00.000Z")),
      recurrence: "FREQ=WEEKLY;BYDAY=TU,FR;COUNT=10"
  }, {
      medID: "Prepare Development Plan",
      startDate: Timestamp.fromDate(new Date("2021-05-27T08:00:00.000Z")),
      endDate: Timestamp.fromDate(new Date("2021-05-27T10:30:00.000Z"))
  }, {
      medID: "Testing",
      startDate: Timestamp.fromDate(new Date("2021-05-23T09:00:00.000Z")),
      endDate: Timestamp.fromDate(new Date("2021-05-23T10:00:00.000Z")),
      recurrence: "FREQ=WEEKLY;INTERVAL=2;COUNT=2"
  }, {
      medID: "Meeting of Instructors",
      startDate: Timestamp.fromDate(new Date("2021-05-24T10:00:00.000Z")),
      endDate: Timestamp.fromDate(new Date("2021-05-24T11:15:00.000Z")),
      recurrence: "FREQ=DAILY;BYDAY=WE;UNTIL=20211001"
  }, {
      medID: "Recruiting students",
      startDate: Timestamp.fromDate(new Date("2021-05-25T08:00:00.000Z")),
      endDate: Timestamp.fromDate(new Date("2021-05-25T09:00:00.000Z")),
      recurrence: "FREQ=YEARLY",
  }, {
      medID: "Monthly Planning",
      startDate: Timestamp.fromDate(new Date("2021-05-26T09:30:00.000Z")),
      endDate: Timestamp.fromDate(new Date("2021-05-26T10:45:00.000Z")),
      recurrence: "FREQ=MONTHLY;BYMONTHDAY=28;COUNT=1"
  }
];

@Injectable({
  providedIn: 'root'
})
export class MarService {
  getAppointments(): Appointment[] {
    return appointments;
  }
  constructor() { }
}
