import { Component, OnInit } from '@angular/core';
import { User } from '../../type/user.type';
import { Patient } from 'src/app/type/patient.type';
import { UserService } from 'src/app/services/user.service';
import { PageComponent } from 'src/app/shared/page.component';
import { PatientService } from 'src/app/services/patient.service';
import { TableColumn } from 'src/app/type/table-column.type';
import { Router } from '@angular/router';
import { onAuthStateChanged, getAuth } from 'firebase/auth';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { PatientListDialogComponent } from 'src/app/component/patient-list-dialog/patient-list-dialog.component';
import { ActionName, TableEvent } from 'src/app/type/table-action.enum';
import { FileUploadDialogComponent } from 'src/app/shared/file-upload-dialog/file-upload-dialog.component';
import { StudentPatientSelectDialogComponent } from 'src/app/component/student-patient-select-dialog/student-patient-select-dialog.component';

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
      (element: User) => element.getLastFirstName()),
  ];

  // Used for importing users
  importedStudents: string[] = [];
  importErrors: string[] = [];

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

  openStudentPatientSelectDialog(studentPatients: any[]): void {
    const dialogRef = this.dialog.open(StudentPatientSelectDialogComponent, {
      width: '500px',
      data: studentPatients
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
      let tempData: any[] = []

      // Retrieve patient document linked to the uID
      this.patientService.getStudentPatientbyId(studentId as any).then(
        (res) => {
          res.forEach(doc => 
            {
              tempData.push({name: doc.get("firstName") + " " + doc.get("middleName") + " " + doc.get("lastName"), uid: doc.id})
            })
          this.openStudentPatientSelectDialog(tempData)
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
    this.currentUser.patientIds.forEach((id) => {
      this.patientService.getPatient(id, "patients")
        .subscribe(
          // Success
          (res) => {
            this.addPatient(res);
            if(this.patients.length == this.currentUser.patientIds.length) {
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

    // Get each patient that the user has
    if(this.currentUser.patientIds.length > 0) {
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
        res.forEach((doc: any) => 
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
      new User(res.id, student.email, student.firstName, student.lastName, student.role)
    )
  }

  assignPatient(patient: Patient) {
    /*
      input: patient object
      basic description: create studentPatients in the firebase
    */
    this.students.forEach(student => {
      // Checks for student having a patient assigned before
      this.patientService.patientDuplicateCheck(student.getId(), patient.getId(), "studentPatients").then(
        res => {
          // If not assigned
          if(res.empty) {
            patient.setStudentId(student.getId()) // getStduentId() for studentId, getId() for uid
            this.patientService.createStudentPatient(patient)
          }
          // If assigned 
          else {
            alert("student " + student.getLastFirstName() + " already has patient assigned")
          }
        }
      )
    })
    console.log("assignPatient works!")
  }

  deletePatients(patientUid: string, studentList: string[], col: string): void {
    // TODO: May need to add forEach to extract id from studentList
    this.patientService.deleteStudentPatient(studentList, patientUid, col)
    console.log("deletePatients work!")
  }

  createStudents(studentListString: string) {
    // Ignore first row, since first row is column headers
    let newStudents = studentListString.split('\r').slice(1);
    this.isLoading = true;
    newStudents.forEach((studentString) => {
      // Try to add data; if data is not valid, add to errors array
      try {
        let userParams = studentString.split(',').filter(x => x != "").map(x => x.trim());
        // Parameter order: id, email, first name, last name, role
        let student = new User(userParams[0], userParams[1], userParams[2], userParams[3],
                                "student");
        if(!student.hasValidEmail()) {
          throw new Error();
        }

        this.userService.createUser(student);
      }
      catch(e) {
        this.importErrors.push(studentString)
      }
    })

    this.isLoading = false;

    // Display errors, if any
    if(this.importErrors.length > 0) {
      let errorString = this.importErrors.join("\n")
      console.error("Could not import the following data:", errorString, 
                    "\nVerify that your file is correctly formatted and that no data is missing.")
      // TODO: make this a dialog box
    }
  }

  openUploadStudentDialog() {
    this.importErrors = [];
    const dialogRef = this.dialog.open(FileUploadDialogComponent, {
      width: '500px',
      data: {title: "Import Students", fileResult: this.importedStudents}
    })

    // result is string, since fileReader returns string after parsing file
    dialogRef.afterClosed().subscribe((result: string) => {
      this.createStudents(result);
    })
  }
}
