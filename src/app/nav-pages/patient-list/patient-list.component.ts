import { Component, Inject, OnInit } from '@angular/core';
import { User } from '../../interface/user.model';
import { Patient } from '../../interface/patient.model';
import { UserService } from 'src/app/services/user.service';
import { PageComponent } from 'src/app/base/page.component';
import { PatientService } from 'src/app/services/patient.service';
import { TableColumn } from 'src/app/interface/table-column.model';
import { Router } from '@angular/router';
import { onAuthStateChanged, getAuth } from 'firebase/auth';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { PatientListDialogComponent } from 'src/app/component/patient-list-dialog/patient-list-dialog.component';
import { ActionName, TableEvent } from 'src/app/interface/table-action.model';

@Component({
  selector: 'app-patient-list',
  templateUrl: './patient-list.component.html',
  styleUrls: ['./patient-list.component.scss']
})
export class PatientListComponent extends PageComponent implements OnInit {

  currentUser = new User();
  patients: Patient[] = [];
  students: User[] = [];
  // Variable used for accepting return value from modal
  selectedPatient: string = "";

  // Patient table configurations
  public patientColumns: TableColumn[] = [
    new TableColumn("MRN", "mrn",
      (element: Patient) => element.getId()),
    new TableColumn("Patient Name", "patientName",
    (element: Patient) => element.getLastFirstMiddle())
  ];

  // Student table configuration
  public studentColumns: TableColumn[] = [
    new TableColumn("UID", "uid",
      (element: User) => element.getId()),
    new TableColumn("Student Name", "studentName",
      (element: User) => element.getLastFirstMiddle()),
    new TableColumn("Student ID", "studentId",
      (element: User) => element.getStudentId())
  ];

  constructor(private router: Router,
              private userService: UserService, 
              private patientService: PatientService,
              private dialog: MatDialog) { 
    super();
  }

  ngOnInit(): void {
    super.ngOnInit();
    onAuthStateChanged(getAuth(), (user) => {
      // User login
      if (user) {
        this.getCurrentUser(user.uid)
      }

      // Guest login
      else {
        this.getCurrentUser("lNKFBDVYH5ZToKW93hviSiNFkOt2")   // TODO: remove id
      }
    })
  }

  // Open modal dialog
  openDialog(): void {
    const dialogRef = this.dialog.open(PatientListDialogComponent, {
      width: '500px',
      data: this.patients
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.assignPatient(result)
      }
      console.log('The dialog was closed');
    });
  }

  // For master patient data
  goToPatient(event: TableEvent) {
    if(event.action.name == ActionName.Navigate) {
      let patientId = event.data  // id is passed from emr-table
      this.router.navigate(['/patient', "patients", patientId]);
    }
    else{
      console.error("Error in navigating to patient: event is not category 'Navigate")
    }
  }

  // For nurse specific patient
  goToStudentPatient(event: TableEvent) {
    if(event.action.name == ActionName.Navigate) {
      let studentId = event.data  // id is passed from emr-table
      console.log(studentId)

      // Retrieve patient document linked to the uID
      this.patientService.getStudentPatientbyId(studentId as any).then(
        (res) => {
          res.forEach(doc => 
            {
              this.router.navigate(['/patient', "studentPatients", doc.id]);
            })
        },
        (err) => {
          console.log(err);
        }
      )
    }
    else{
      console.error("Error in navigating to patient: event is not category 'Navigate")
    }
  }

  getCurrentUser(uid: string) {
    this.userService.getUser(uid)
      .subscribe(
        // Success
        (res) => {
          this.setCurrentUser(res);
          if (this.currentUser.role === "admin") {
            this.getAllStudents();
            console.log(this.students)
          }
        },
        // Error
        (err) => console.error("Error loading user data!"),
        // Completion Handler
        () => console.log("User loaded successfully!")
      );
  }

  getPatients() {
    this.currentUser.patients.forEach((patient) => {
      // TODO: Change hard-coded "patients" to more flexible variable
      this.patientService.getPatient(patient.id, "patients")
        .subscribe(
          // Success
          (res) => {
            this.addPatient(res);
            if(this.patients.length == this.currentUser.patients.length) {
              this.isLoading = false;
            }
          },
          // Error
          (err) => console.error("Error loading user data!"),
          // Completion Handler
          () => {}
        )
    })
  }

  setCurrentUser(res: any) {
    // Put JSON data into JavaScript object
    Object.assign(this.currentUser, res.data());
    this.currentUser.setId(res.id);
    this.currentUser.toJSObject();

    // Get each patient that the user has
    if(this.currentUser.patients.length > 0) {
      this.getPatients();
    }
    else {
      this.isLoading = false;
    }
  }

  addPatient(res: any) {
    let patient = new Patient();
    Object.assign(patient, res.data());
    patient.setId(res.id)

    this.patients.push(
      patient
    );
  }

  getAllStudents(){
    this.userService.getAllUsers().then(
      (res) => {
        res.forEach(doc => 
          {
            this.addStudent(doc)
          })
      },
      (err) => {
        console.log(err);
      }
    )
  }

  addStudent(res: any) {
    let student = new User();
    Object.assign(student, res.data())

    this.students.push(
      new User(res.id, student.firstName, student.middleName, student.lastName, student.role, student.userID)
    )
  }

  assignPatient(patient: Patient) {
    /*
      input: patient object
      basic description: create studentPatients in the firebase
    */
    this.students.forEach(student => {
      // Checks for student having a patient assigned before
      this.patientService.getStudentPatientbyId(student.getId()).then(
        res => {
          // If not assigned
          if(res.empty) {
            patient.setStudentId(student.getId()) // getStduentId() for studentId, getId() for uid
            this.patientService.createStudentPatient(patient)
          }
          // If assigned 
          else {
            alert("student " + student.getLastFirstMiddle() + " already has patient assigned")
          }
        }
      )

    })

    console.log("assignPatient works!")
  }
}
