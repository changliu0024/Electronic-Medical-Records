import { Timestamp } from "firebase/firestore";

export class Appointment {
  medId: string;
  dosage: string;
  startDate: Timestamp | Date; // scheduled date on when to give the patient meds
  endDate: Timestamp | Date;   // ending boundary on when to give the patient meds
  givenDate?: Date;            // date/time when the med was given to the patient
  administered: boolean;
  recurrence?: string;

  constructor(medId?: string, dosage?: string, startDate?: Timestamp | Date, endDate?: Timestamp | Date, administered?: boolean) {
    this.medId = medId ? medId : "";
    this.dosage = dosage ? dosage : "";
    this.startDate = startDate ? startDate : Timestamp.now();
    this.endDate = endDate ? endDate : Timestamp.now();
    this.administered = administered != null ? administered : false;
    // this.givenDate = givenDate ? givenDate : new Date(); // might not need this
  }

  medAdministered() {
    this.administered = true;
  }

  getBackgroundColor() {
    if(this.administered) {
      return "#999999"
    }
    return "#3F51B5"
  }

  fromFirebase() {
    if(this.startDate instanceof Timestamp) {
      this.startDate = (this.startDate as Timestamp).toDate();
    }
    if(this.endDate instanceof Timestamp) {
      this.endDate = (this.endDate as Timestamp).toDate();
    }
  }

  toFirebase() {
    if(this.startDate instanceof Date) {
      console.log(this.startDate)
      this.startDate = Timestamp.fromDate(this.startDate);
    }
    if(this.endDate instanceof Date) {
      this.endDate = Timestamp.fromDate(this.endDate);
    }
  }
}

let diff = 60;
let now = new Date();
let later = new Date(now.getTime() + diff*60000);

export const appointments: Appointment[] = [
  new Appointment("Ibuprofen", 
                  "10mg",
                  Timestamp.fromDate(now),
                  Timestamp.fromDate(later)
                  )
];

// export const appointments: marAppointment[] = [
//   {
//       medID: "Install New Database",
//       startDate: Timestamp.fromDate(new Date("2021-05-23T08:45:00.000Z")),
//       endDate: Timestamp.fromDate(new Date("2021-05-23T09:45:00.000Z"))
//   }, {
//       medID: "Create New Online Marketing Strategy",
//       startDate: Timestamp.fromDate(new Date("2021-05-24T09:00:00.000Z")),
//       endDate: Timestamp.fromDate(new Date("2021-05-24T11:00:00.000Z"))
//   }, {
//       medID: "Upgrade Personal Computers",
//       startDate: Timestamp.fromDate(new Date("2021-05-25T10:15:00.000Z")),
//       endDate: Timestamp.fromDate(new Date("2021-05-25T13:30:00.000Z"))
//   }, {
//       medID: "Customer Workshop",
//       startDate: Timestamp.fromDate(new Date("2021-05-26T08:00:00.000Z")),
//       endDate: Timestamp.fromDate(new Date("2021-05-26T10:00:00.000Z")),
//       recurrence: "FREQ=WEEKLY;BYDAY=TU,FR;COUNT=10"
//   }, {
//       medID: "Prepare Development Plan",
//       startDate: Timestamp.fromDate(new Date("2021-05-27T08:00:00.000Z")),
//       endDate: Timestamp.fromDate(new Date("2021-05-27T10:30:00.000Z"))
//   }, {
//       medID: "Testing",
//       startDate: Timestamp.fromDate(new Date("2021-05-23T09:00:00.000Z")),
//       endDate: Timestamp.fromDate(new Date("2021-05-23T10:00:00.000Z")),
//       recurrence: "FREQ=WEEKLY;INTERVAL=2;COUNT=2"
//   }, {
//       medID: "Meeting of Instructors",
//       startDate: Timestamp.fromDate(new Date("2021-05-24T10:00:00.000Z")),
//       endDate: Timestamp.fromDate(new Date("2021-05-24T11:15:00.000Z")),
//       recurrence: "FREQ=DAILY;BYDAY=WE;UNTIL=20211001"
//   }, {
//       medID: "Recruiting students",
//       startDate: Timestamp.fromDate(new Date("2021-05-25T08:00:00.000Z")),
//       endDate: Timestamp.fromDate(new Date("2021-05-25T09:00:00.000Z")),
//       recurrence: "FREQ=YEARLY",
//   }, {
//       medID: "Monthly Planning",
//       startDate: Timestamp.fromDate(new Date("2021-05-26T09:30:00.000Z")),
//       endDate: Timestamp.fromDate(new Date("2021-05-26T10:45:00.000Z")),
//       recurrence: "FREQ=MONTHLY;BYMONTHDAY=28;COUNT=1"
//   }
// ];