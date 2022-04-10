/**
 * Page responsible for handling all the student/user/nurse related activities
 * including assgining or deleting patient(s) from the user or uploading more students
 */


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
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent extends PageComponent implements OnInit {
  currentUser = new User();
  patients: Patient[] = [];
  students: any[] = [];
  
  // Variable used for accepting return value from modal
  selectedPatient: string = "";

  // Student table configuration
  public studentColumns: TableColumn[] = [
    new TableColumn("UID", "uid",
      (element: any) => element.user.getId()),
    new TableColumn("Student Name", "studentName",
      (element: any) => element.user.getLastFirstName()),
  ];

  // Used for importing users
  importedStudents: string[] = [];
  importErrors: string[] = [];

  constructor(private router: Router,
              userService: UserService, 
              private patientService: PatientService,
              private dialog: MatDialog) { 
    super(userService);
  }

  ngOnInit(): void {
    super.ngOnInit();
    // Checks for login status
    onAuthStateChanged(getAuth(), (user) => {
      // User is logged in
      if (user) {
        this.getCurrentUser(user.uid)
      }
      // User is not logged in (Currently used for guest login)
      else {
        this.getCurrentUser("MR2H0y5piRSpCF7Ty8KtiS9ai0X2")   // TODO: remove id
      }
    })
    console.log("current user: ", this.students)
  }

  /**
   * Get logged in user data from the firebase based on user's id.
   * 
   * @param uid
   */
  getCurrentUser(uid: string) {
    // Get logged in user data from the firebase
    this.userService.getUser(uid)
      .subscribe(
        // Success
        (action) => {
          this.setCurrentUser(action);
          this.getAllStudents();
        },
        // Error
        (err) => console.error("Error loading user data!"),
        // Completion Handler
        () => console.log("User loaded successfully!")
      );
  }

  /**
   * Flip "checked" boolean value of the student after clicking the checkbox
   * 
   * @param event 
   */
  studentCheckToggle(event: any) {
    // Get the index value of checked student row
    let index = this.students.findIndex(obj => obj.user.getId() == event);
    this.students[index].checked = this.students[index].checked? false : true;
  }

  // For accessing patient data specific to the individual student
  goToStudentPatient(event: TableEvent) {
    if(event.action.name == ActionName.Navigate) {
      let studentId = event.data  // id is passed from emr-table
      let tempData: any[] = []

      // Retrieve patient document linked to the uID
      this.patientService.getStudentPatientbyId(studentId as any).then(
        (res) => {
          res.forEach(doc => 
            {
              tempData.push({
                name: doc.get("firstName") + 
                  " " + doc.get("middleName") + 
                  " " + doc.get("lastName"), 
                uid: doc.id})
            })
          // Open dialog to allow admin to select from the list of patients assigned to student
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

  /**
   *  Get all "patient" documents linked to logged in user
   */
  getPatients() {
    this.currentUser.patientIds.forEach((id) => {
      this.patientService.getPatient(id, "patients")
        .subscribe(
          (action) => {
            let patient = new Patient();
            let obj = { id: action.payload.id, ...action.payload.data() as object };
            Object.assign(patient, obj)
            this.patients.push(patient);

            if(this.patients.length == this.currentUser.patientIds.length) {
              this.stopLoading();
            }
          },
          (err) => console.error("Error loading patient data!"),
        )
    })
  }

  setCurrentUser(res: any) {
    // Put JSON data into JavaScript object
    Object.assign(this.currentUser, res.payload.data());
    this.currentUser.setId(res.payload.id);

    // Get each patient that the user has
    if(this.currentUser.patientIds.length > 0) {
      this.getPatients();
    }
    else {
      this.isLoading = false;
    }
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
      {
        user: new User(res.id, student.email, student.firstName, student.lastName, student.role),
        checked:false
      }
    )
  }

  /*
    input: patient object
    basic description: create studentPatients in the firebase
  */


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

  // Open modal dialog
  openDialog(operation: string): void {
    const dialogRef = this.dialog.open(PatientListDialogComponent, {
      width: '500px',
      data: {
        title: "List of Patients",
        prompt: "Which patients would you like to assign to students?",
        buttonLabel: "Assign Patients",
        patients: this.patients
      }
    });

    let tempStudentList: string[] = []
    this.students.filter(this.studentChecked).forEach(
      obj => tempStudentList.push(obj.user.getId())
    )

    // Retrieve data from the dialog
    // dialogRef.afterClosed().subscribe(result => {
    //   if (result && operation == "assign") {
    //     this.assignPatient(result, tempStudentList)
    //   } else if (result && operation == "delete") {
    //     this.deletePatients(result.getId(), tempStudentList, "studentPatients")
    //   }
    //   console.log('The dialog was closed');
    // });
    dialogRef.afterClosed().subscribe(result => {
      if(result){
        switch(operation) {
          case "assign":
            this.assignPatient(result, tempStudentList);
            break
          case "delete":
            this.deletePatients(result.getId(), tempStudentList, "studentPatients")
            break;
          case "update":
            console.log("update works!")
            break;
          default:
            alert("Invalid operation")
        }
      }
      console.log('The dialog was closed');
    });
  }

  // Function used for the filter in openDialog
  studentChecked(user: any) {
    return user.checked
  }

  assignPatient(patient: Patient, studentList: string[]): void {
    if(studentList.length > 0){
      studentList.forEach(student => {
        // Checks for student having a patient assigned before
        console.log("patient: ", patient)
        this.patientService.patientDuplicateCheck(student, patient.getId(), "studentPatients").then(
          res => {
            console.log("res: ", res)
            // If not assigned
            if(res.empty) {
              patient.setStudentId(student) // getStduentId() for studentId, getId() for uid
              this.patientService.createStudentPatient(patient)
            }
            // If assigned 
            else {
              alert("student already has patient assigned")
            }
          }
        )
      })
    }
    else {
      alert("no student was selected")
    }
  }

  /**
   * 
   */
  deletePatients(patientUid: string, studentList: string[], col: string): void {
    // Check if any student is selected
    if(studentList.length) {
      studentList.forEach(student => this.patientService.deleteStudentPatient(student, patientUid, col))
    } else{
      alert("no student was selected")
    }

    console.log("deletePatients work!")
  }

  // Open dialog for selecting studentPatient 
  openStudentPatientSelectDialog(studentPatients: any[]): void {
    const dialogRef = this.dialog.open(StudentPatientSelectDialogComponent, {
      width: '500px',
      data: studentPatients
    });
  }

  // Open dialog for the student import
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
