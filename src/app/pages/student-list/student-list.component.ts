/**
 * Page responsible for handling all the student/user/nurse related activities
 * including assgining or deleting patient(s) from the user or uploading more students
 */

import { Component, OnInit, ViewChild } from '@angular/core';
import { User } from '../../shared/models/user.model';
import { Patient } from 'src/app/shared/models/patient.model';
import { UserService } from 'src/app/shared/services/user.service';
import { PageComponent } from 'src/app/shared/page.component';
import { PatientService } from 'src/app/shared/services/patient.service';
import { PatientListDialogComponent } from 'src/app/pages/patient-list/patient-list-dialog/patient-list-dialog.component';
import { StudentPatientSelectDialogComponent } from 'src/app/pages/student-list/student-patient-select-dialog/student-patient-select-dialog.component';
import { isEqual, transform, isArray, isObject, merge } from 'lodash';
import { ERROR, SUCCESS } from 'src/app/global';
import { StudentDialogComponent } from 'src/app/pages/student-list/student-dialog/student-dialog.component';
import { Table } from 'primeng/table';
import { ToastService } from 'src/app/shared/services/toast.service';
import { AuthService } from 'src/app/shared/services/auth.service';
import { DialogService } from 'primeng/dynamicdialog';
import { forkJoin, Subscription } from 'rxjs';
import { DocumentData, QueryDocumentSnapshot } from 'firebase/firestore';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss'],
  providers: [DialogService],
})
export class StudentListComponent extends PageComponent implements OnInit {
  studentsSubscription?: Subscription;

  patients: Patient[] = [];

  /**
   * The list of students to display in the table.
   */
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
  tableFilterFields: string[] = ['id', 'firstName', 'lastName', 'email'];

  // Used for importing users
  file?: Blob;
  importedStudents: string[] = [];
  importErrors: string[] = [];
  showImportStudentsDialog = false;

  constructor(
    authService: AuthService,
    private userService: UserService,
    private patientService: PatientService,
    private dialogService: DialogService,
    private toastService: ToastService
  ) {
    super(authService);
    this.fetchStudents();

    // Get the user's students each time the user's data changes.
    // this.currentUserSub = this.authService.currentUser$.subscribe(() => {
    //   this.startLoading();
    //   this.getStudents();
    // });
  }

  ngOnInit(): void {
    super.ngOnInit();
  }

  /**
   * Unsubscribes from the currentUser$ Observable.
   */
  ngOnDestroy() {
    super.ngOnDestroy();
    this.studentsSubscription?.unsubscribe();
    this.currentUserSub.unsubscribe();
  }

  /**
   * Retrieves all students one time.
   */
  fetchStudents() {
    this.startLoading();
    this.studentsSubscription = this.userService.getAllStudents().subscribe((res) => {
      this.students = res.docs.map((docSnapshot) => this.getUserFromSnapshot(docSnapshot));
      this.stopLoading();
    });
  }

  /**
   * Takes data from a Firestore document snapshot and converts it into a
   * User object.
   *
   * @param snapshot Snapshot of the user document
   * @returns User object with the document data
   */
  getUserFromSnapshot(snapshot: QueryDocumentSnapshot<DocumentData>): User {
    let user = new User();
    let obj = { id: snapshot.id, ...snapshot.data() };
    Object.assign(user, obj);
    return user;
  }

  /**
   * Filters the data in the table based on the text in the search field
   * HTML input element. The data is filtered based on whether the any
   * of the fields in the tableFilterFields array contain the text.
   *
   * @param target The search field HTML input element.
   */
  filterTable(target: EventTarget | null) {
    if (target) {
      this.studentTable?.filterGlobal((target as HTMLInputElement).value, 'contains');
    }
  }

  openStudentDialog() {
    const dialogRef = this.dialogService.open(StudentDialogComponent, {});

    // Execute REST operations based on action
    // dialogRef.onClose.subscribe((student: User) => {
    //   if (student) {
    //     switch (event.action.name) {
    //       case ActionName.Create: {
    //         // this.userService.createUser(student);
    //         break;
    //       }
    //       case ActionName.Update: {
    //         this.userService.updateUser(student);
    //         break;
    //       }
    //       case ActionName.Delete: {
    //         this.userService.deleteUser(student.id);
    //         break;
    //       }
    //       default: {
    //         console.log(event.action.name, invalidActionErrorSuffix);
    //       }
    //     }
    //   }
    // });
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
  goToStudentPatient() {
    // if (event.action.name == ActionName.Navigate) {
    //   let studentId = event.data; // id is passed from emr-table
    //   let tempData: any[] = []; // temporarily store patient's full name and uid to be passed down to the dialog
    //   // Retrieve studentPatient document from firebase linked to the template patient uID
    //   this.patientService.getStudentPatientbyId(studentId as any).then(
    //     (res) => {
    //       res.forEach((doc) => {
    //         tempData.push({
    //           name: doc.get('firstName') + ' ' + doc.get('middleName') + ' ' + doc.get('lastName'),
    //           uid: doc.id,
    //         });
    //       });
    //       // Open dialog to allow admin to select from the list of patients assigned to student
    //       this.openStudentPatientSelectDialog(tempData);
    //     },
    //     (err) => {
    //       console.log(err);
    //     }
    //   );
    // } else {
    //   console.error("Error in navigating to patient: event is not category 'Navigate");
    // }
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
    const dialogRef = this.dialogService.open(PatientListDialogComponent, {
      width: '50%',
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
    // dialogRef.afterClosed().subscribe((results) => {
    //   results.forEach((result: Patient) => {
    //     if (result) {
    //       switch (operation) {
    //         case 'assign':
    //           this.assignPatient(result, tempStudentList);
    //           break;
    //         case 'delete':
    //           this.deletePatients(result.getId(), tempStudentList, 'studentPatients');
    //           break;
    //         case 'update':
    //           this.updatePatient(result.getId(), result, tempStudentList, 'studentPatients');
    //           break;
    //         default:
    //           alert('Invalid operation');
    //       }
    //     }
    //   });
    //   console.log('The dialog was closed');
    // });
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
          // this.userService.tempAddPatientId(docs.id, studentId);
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
    const dialogRef = this.dialogService.open(StudentPatientSelectDialogComponent, {
      width: '50%',
      data: studentPatients,
    });
  }

  /**
   * Open dialog box for the importing students.
   */
  openImportStudentsDialog() {
    this.showImportStudentsDialog = true;
    this.importErrors = [];
  }

  onCloseImportStudentsDialog(file?: Blob) {
    if (file) {
      const fileReader = new FileReader();
      fileReader.onload = (progressEvent) => {
        const fileResult = progressEvent.target?.result as string;
        let studentArray = this.getStudentsFromFile(fileResult);
        if (studentArray.length > 0) {
          this.importStudents(studentArray);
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

  importStudents(studentArray: User[]) {
    this.toastService.clear();
    studentArray.forEach((student: User) => {
      student.sanitize();
      forkJoin([this.userService.createUserAccount(student), this.userService.upsertUserDocument(student)]).subscribe(
        (res) => {
          const accountRes = res[0];
          if (accountRes.data.uid) {
            this.toastService.addOne({
              severity: SUCCESS,
              summary: 'Success',
              detail: `Created account for: ${accountRes.data.uid} ${student.firstNameLastName}`,
              life: 2000,
            });
          } else {
            this.toastService.addOne({
              severity: ERROR,
              summary: `Unable to create account for: ${student.id} ${student.firstNameLastName}!`,
              detail: accountRes.data.error.errorInfo.message,
              life: 5000,
            });
          }
        }
      );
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
