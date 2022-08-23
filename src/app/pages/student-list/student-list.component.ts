/**
 * Page responsible for handling all the student/user/nurse related activities
 * including assgining or deleting patient(s) from the user or uploading more students
 */

import { Component, OnInit, ViewChild } from '@angular/core';
import { User } from '../../types/user.type';
import { Patient } from 'src/app/types/patient.type';
import { UserService } from 'src/app/services/user.service';
import { PageComponent } from 'src/app/shared/page.component';
import { PatientService } from 'src/app/services/patient.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { PatientListDialogComponent } from 'src/app/pages/patient-list/patient-list-dialog/patient-list-dialog.component';
import { ActionName, TableAction, TableEvent } from 'src/app/types/table-action.enum';
import { StudentPatientSelectDialogComponent } from 'src/app/component/student-patient-select-dialog/student-patient-select-dialog.component';
import { isEqual, transform, isArray, isObject, merge } from 'lodash';
import {
  ACTION_ADD_STUDENT,
  invalidActionErrorSuffix,
  ACTION_REMOVE_STUDENT,
  ACTION_UPDATE_STUDENT_INFO,
} from 'src/app/global';
import { StudentDialogComponent } from 'src/app/pages/student-list/student-dialog/student-dialog.component';
import { Table } from 'primeng/table';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss'],
})
export class StudentListComponent extends PageComponent implements OnInit {
  patients: Patient[] = [];
  students: User[] = [];

  /**
   * List containing only the IDs for all existing students.
   */
  ids: string[] = [];

  // Variable used for accepting return value from modal
  selectedPatient: string = '';

  /**
   * The PrimeNG table HTML element.
   */
  @ViewChild('studentTable') studentTable: Table | undefined;

  /**
   * The fields to filter the table by when using the search bar.
   */
  globalFilterFields: string[] = ['id', 'firstName', 'lastName', 'email'];

  // Used for importing users
  file?: Blob;
  importedStudents: string[] = [];
  importErrors: string[] = [];
  showUploadStudentDialog = false;

  constructor(
    private router: Router,
    userService: UserService,
    private patientService: PatientService,
    private dialog: MatDialog
  ) {
    super(userService);

    // Get the user's students each time the user's data changes.
    this.currentUserSub = this.userService.currentUser$.subscribe(() => {
      this.startLoading();
      this.getStudents();
    });
  }

  ngOnInit(): void {
    super.ngOnInit();
  }

  /**
   * Unsubscribes from the currentUser$ Observable.
   */
  ngOnDestroy() {
    super.ngOnDestroy();
    this.currentUserSub.unsubscribe();
  }

  /**
   * Filters the data in the table based on the text in the search field
   * HTML input element. The data is filtered based on whether the any
   * of the fields in the globalFilterFields array contain the text.
   *
   * @param target The search field HTML input element.
   */
  applyGlobalFilter(target: EventTarget | null) {
    if (target) {
      this.studentTable?.filterGlobal((target as HTMLInputElement).value, 'contains');
    }
  }

  /**
   * Interprets the event passed by the user clicking a button in the table.
   * Essentially, it calls a specific function based on the button pressed.
   *
   * @param event Specifies the action to carry out and the Medication object to act upon.
   */
  handleAction(event?: TableEvent) {
    // If event was not specified, assume action is an "Add Student"
    if (!event) {
      // Create new TableEvent for "Add Student" operation
      // Pass a new student and the list of student IDs for validation
      event = new TableEvent(new TableAction(ActionName.Add, 'add'), { student: new User(), ids: this.ids });
    }
    // If the event is specified (edit or delete), don't pass any IDs since
    // they are not needed
    else {
      // Translate button labels into ActionName enumeration and update the action name
      //  in the TableEvent to pass to the dialog
      const action = this.getActionName(event.action.name);
      event = new TableEvent(new TableAction(action, ''), { student: event.data, ids: [] });
    }

    this.openStudentDialog(event);
  }

  /**
   * Opens a StudentDialogComponent. Passes a TableEvent object as data to the dialog.
   * The TableEvent object contains:
   *    (1) a TableAction object, and
   *    (2) an object containing a User object and an array of all existing student IDs.
   * The array of IDs is used in the "Add" action to check an inputted user's ID
   * against currently existing user IDs. This is to ensure the admin does not
   * enter an aleady-existing user ID.
   * After the dialog is closed, executes a REST operation on the current user
   * based on what action was selected.
   *
   * @param event Specifies the action to carry out and the User object to act upon.
   */
  openStudentDialog(event: TableEvent) {
    const dialogRef = this.dialog.open(StudentDialogComponent, {
      data: event,
    });

    // Execute REST operations based on action
    dialogRef.afterClosed().subscribe((student: User) => {
      if (student) {
        switch (event.action.name) {
          case ActionName.Add: {
            this.userService.createUser(student);
            break;
          }
          case ActionName.Edit: {
            this.userService.updateUser(student);
            break;
          }
          case ActionName.Delete: {
            this.userService.deleteUser(student.id);
            break;
          }
          default: {
            console.log(event.action.name, invalidActionErrorSuffix);
          }
        }
      }
    });
  }

  /**
   * Flip "checked" boolean value of the student after clicking the checkbox
   *
   * @param event
   */
  studentCheckToggle(event: any) {
    // Get the index value of checked student row
    // let index = this.students.findIndex(obj => obj.student.getId() == event);
    // flip checked boolean value of a index row
    // this.students[index].checked = this.students[index].checked? false : true;
  }

  /**
   * Populate the array with the
   *
   * @param event
   */
  goToStudentPatient(event: TableEvent) {
    if (event.action.name == ActionName.Navigate) {
      let studentId = event.data; // id is passed from emr-table
      let tempData: any[] = []; // temporarily store patient's full name and uid to be passed down to the dialog

      // Retrieve studentPatient document from firebase linked to the template patient uID
      this.patientService.getStudentPatientbyId(studentId as any).then(
        (res) => {
          res.forEach((doc) => {
            tempData.push({
              name: doc.get('firstName') + ' ' + doc.get('middleName') + ' ' + doc.get('lastName'),
              uid: doc.id,
            });
          });
          // Open dialog to allow admin to select from the list of patients assigned to student
          this.openStudentPatientSelectDialog(tempData);
        },
        (err) => {
          console.log(err);
        }
      );
    } else {
      console.error("Error in navigating to patient: event is not category 'Navigate");
    }
  }

  /**
   *  Get all "patient" documents linked to current user
   */
  getPatients() {
    this.currentUser.patientIds.forEach((id) => {
      this.patientService.getPatient(id, 'patients').subscribe(
        (action) => {
          let patient = new Patient();
          let obj = { id: action.payload.id, ...(action.payload.data() as object) };
          Object.assign(patient, obj);
          this.patients.push(patient);

          if (this.patients.length == this.currentUser.patientIds.length) {
            this.stopLoading();
          }
        },
        (err) => console.error('Error loading patient data!')
      );
    });
  }

  /**
   * Retrieve QuerySnapshot from the firebase backend
   * that meets the condition of role being a "student"
   * from the "users" document
   */
  getStudents() {
    this.students = [];
    this.runLoadingCheck();
    this.currentUser.studentIds?.forEach((id) => {
      this.userService
        .getStaticUser(id)
        .then((res: User | null) => {
          if (res != null) {
            this.students.push(res);
          }
        })
        .catch((err) => {
          console.error('Error in getting student:', id, err);
          this.stopLoading();
        })
        .finally(() => {
          this.runLoadingCheck();
        });
    });
  }

  /**
   * Add student object to the "students" array
   *
   * @param res User firebase document containing user information
   */
  addStudent(res: any) {
    let student = new User();
    Object.assign(student, res.data());

    this.students.push(new User(res.id, student.email, student.firstName, student.lastName, student.role));
  }

  // Open modal dialog
  openDialog(operation: string): void {
    const dialogRef = this.dialog.open(PatientListDialogComponent, {
      width: '500px',
      data: {
        title: 'List of Patients',
        prompt: `Which patients would you like to ${operation}?`,
        buttonLabel: `${operation} Patients`,
        patients: this.patients,
        type: 'studentPatient',
      },
    });

    // Temporary studentList to perform action to selected users
    let tempStudentList: string[] = [];
    // this.students.filter(this.studentChecked).forEach(
    // obj => tempStudentList.push(obj.student.getId())
    // )

    // Ater dialog is closed, perform an appropriate action based on the operation
    dialogRef.afterClosed().subscribe((results) => {
      results.forEach((result: Patient) => {
        if (result) {
          switch (operation) {
            case 'assign':
              this.assignPatient(result, tempStudentList);
              break;
            case 'delete':
              this.deletePatients(result.getId(), tempStudentList, 'studentPatients');
              break;
            case 'update':
              this.updatePatient(result.getId(), result, tempStudentList, 'studentPatients');
              break;
            default:
              alert('Invalid operation');
          }
        }
      });
      console.log('The dialog was closed');
    });
  }

  /**
   * Function used for filter function. Returns true for users checked
   * at the student list table and false for otherwise.
   *
   * @param user
   * @returns boolean
   */
  studentChecked(user: any) {
    return user.checked;
  }

  /**
   * Assign studentPatient associated with the selected patient template
   *
   * @param patientUid  identification number for the selected patient template
   * @param studentList list of selected students
   */
  assignPatient(patient: Patient, studentList: string[]): void {
    if (studentList.length > 0) {
      studentList.forEach((student) => {
        // Checks if student already had a patient assigned
        this.patientService.patientDuplicateCheck(student, patient.getId(), 'studentPatients').then((res) => {
          // If not assigned
          if (res.empty) {
            // append student id value to the studentPatient to identify who is responsible for this student patient
            patient.setStudentId(student);
            this.patientService.createStudentPatient(patient);
            this.assignStudentPatientToUser(student);
          }
          // If assigned
          else {
            alert(`student ${student} already has patient ${patient.getId()} assigned`);
          }
        });
      });
    } else {
      alert('no student was selected');
    }
  }

  /**
   * @description Add studentPatient to the patient list array on the user when assigning a patient
   * @param studentId
   */
  assignStudentPatientToUser(studentId: string) {
    console.log('studentId: ', studentId);

    this.patientService.getStudentPatientbyId(studentId).then((res) => {
      if (!res.empty) {
        res.forEach((docs) => {
          // TODO: figure out how to use addPatientId() method to replace this function
          this.userService.tempAddPatientId(docs.id, studentId);
        });
      }
    });
  }

  /**
   * Delete studentPatient associated with the selected patient template
   *
   * @param patientUid  identification number for the selected patient template
   * @param studentList list of selected students
   * @param col         collection value for the firebase
   */
  deletePatients(patientUid: string, studentList: string[], col: string): void {
    // Check if any student is selected
    if (studentList.length) {
      studentList.forEach((studentId) => this.patientService.deleteStudentPatient(studentId, patientUid, col));
    } else {
      alert('no student was selected');
    }
  }

  /**
   * Update studentPatient document in the firebase
   * Currently work in progress (Need a way to only update the difference between
   * the template patient data and studentPatient data)
   *
   * @param patientUid  identification number for the selected patient template
   * @param data        patient data for the selected patient template
   * @param studentList list of selected students
   * @param col         collection value for the firebase
   */
  updatePatient(patientUid: string, data: Patient, studentList: string[], col: string) {
    let tempObj: Object = {};

    // Check if any student is selected
    if (studentList.length) {
      studentList.forEach((studId) => {
        // Checks if student has a assigned studentPatient document
        this.patientService.patientDuplicateCheck(studId, patientUid, col).then((res) => {
          // Student has a studentPatient document
          if (!res.empty) {
            res.docs.forEach((doc) => {
              tempObj = merge(doc.data(), this.objectDifference(data, doc.data()));
              console.log(tempObj);
              // Update studentPatient document
              // this.patientService.setPatient(doc.id, tempObj, "studentPatients")
            });
          } else {
            alert('patient not available');
          }
        });
      });
    } else {
      alert('no student was selected');
    }

    console.log('updatePatient work!');
  }

  /**
   * Open dialog box for selecting studentPatient. studentPatients data is
   * transfered to the studentPatientSelectDialog component
   * @param studentPatients
   */
  openStudentPatientSelectDialog(studentPatients: any[]): void {
    const dialogRef = this.dialog.open(StudentPatientSelectDialogComponent, {
      width: '500px',
      data: studentPatients,
    });
  }

  /**
   * Open dialog box for the importing students.
   */
  openUploadStudentDialog() {
    this.showUploadStudentDialog = true;
    this.importErrors = [];
  }

  onCloseUploadStudentDialog(file?: Blob) {
    if (file) {
      const fileReader = new FileReader();
      fileReader.onload = (progressEvent) => {
        const fileResult = progressEvent.target?.result as string;
        let studentArray = this.getStudentsFromFile(fileResult);
        if (studentArray.length > 0) {
          this.uploadStudents(studentArray);
        }
      };
      fileReader.readAsText(file);
    }
  }

  /**
   * Compare two objects and return the differences and common values
   * Potentially used for the updating studentPatient object in firebase
   * Code URL: https://newbedev.com/javascript-typescript-get-difference-between-two-objects-code-example
   *
   * @param origObj   Object 1 for comparison
   * @param newObj    Object 2 for comparison
   * @returns object type that contains difference or commonality of two objects
   */

  objectDifference(origObj: Object, newObj: Object) {
    let changes = (newObj: Object, origObj: Object) => {
      let arrayIndexCounter = 0;
      return transform(newObj, function (result: any, value, key) {
        if (!isEqual(value, origObj[key])) {
          let resultKey = isArray(origObj) ? arrayIndexCounter++ : key;
          result[resultKey] = isObject(value) && isObject(origObj[key]) ? changes(value, origObj[key]) : value;
        }
      });
    };
    return changes(newObj, origObj);
  }

  objectSame(origObj: Object, newObj: Object) {
    let changes = (newObj: Object, origObj: Object) => {
      let arrayIndexCounter = 0;
      return transform(newObj, function (result: any, value, key) {
        if (isEqual(value, origObj[key])) {
          let resultKey = isArray(origObj) ? arrayIndexCounter++ : key;
          result[resultKey] = isObject(value) && isObject(origObj[key]) ? changes(value, origObj[key]) : value;
        }
      });
    };
    return changes(newObj, origObj);
  }

  getActionName(action: string) {
    switch (action) {
      case ACTION_ADD_STUDENT:
        return ActionName.Add;
      case ACTION_UPDATE_STUDENT_INFO:
        return ActionName.Edit;
      case ACTION_REMOVE_STUDENT:
        return ActionName.Delete;
      default:
        return 'Error';
    }
  }

  runLoadingCheck() {
    if (this.students.length >= this.numStudents) {
      this.stopLoading();
    }
  }

  /**
   *
   * @param result The string created by the FileReader.
   */
  getStudentsFromFile(result: string) {
    let studentArray: User[] = [];

    // Clear any previous import errors
    this.importErrors = [];

    // Ignore first row, since first row is column headers
    let newStudents = result.split('\r').slice(1);

    newStudents.forEach((studentInfoString) => {
      // Try to add data; if data is not valid, add to errors array
      try {
        let params = studentInfoString
          .split(',')
          .filter((x) => x != '')
          .map((x) => x.trim());
        let student = new User(...params);
        if (!this.isValidUser(student)) {
          throw new Error();
        }
        studentArray.push(student);
      } catch (e) {
        this.importErrors.push(studentInfoString);
      }
    });

    // Display errors, if any
    if (this.importErrors.length > 0) {
      let errorString = this.importErrors.join('\n');
      console.error(
        'Could not import the following data:',
        errorString,
        '\nVerify that your file is correctly formatted and that no data is missing.'
      );
      // TODO: make this a dialog box
    }

    return studentArray;
  }

  uploadStudents(studentArray: User[]) {
    studentArray.forEach((student: User) => {
      this.userService.createUser(student);
    });
  }

  isValidUser(student: User) {
    return student.hasValidEmail;
  }

  get numStudents() {
    let students = this.currentUser.studentIds;
    return students ? students.length : 0;
  }
}
