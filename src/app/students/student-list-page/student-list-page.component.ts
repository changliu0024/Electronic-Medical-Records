import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { User } from '../../shared/models/user.model';
import { UserService } from 'src/app/shared/services/user.service';
import { PatientService } from 'src/app/shared/services/patient.service';
import { PatientListDialogComponent } from 'src/app/patients/patient-list-page/patient-list-dialog/patient-list-dialog.component';
// import { isEqual, transform, isArray, isObject, merge } from 'lodash';
import { ERROR, SUCCESS } from 'src/app/global';
import { StudentDialogComponent } from 'src/app/students/student-dialog/student-dialog.component';
import { Table } from 'primeng/table';
import { ToastService } from 'src/app/shared/services/toast.service';
import { DialogService } from 'primeng/dynamicdialog';
import { forkJoin, Subject } from 'rxjs';
import { PATH_ASSIGN_PATIENTS, PATH_STUDENTS } from '../students.global';
import { StudentsPageComponent } from '../students-page/students-page';
import { Store } from '@ngrx/store';

/**
 * Page responsible for handling all the student/user/nurse related activities
 * including assgining or deleting patient(s) from the user or uploading more students
 */
@Component({
  selector: 'app-student-list-page',
  templateUrl: './student-list-page.component.html',
  styleUrls: ['./student-list-page.component.scss'],
  providers: [DialogService],
})
export class StudentListPageComponent extends StudentsPageComponent implements OnInit, OnDestroy {
  private readonly onDestroy = new Subject<void>();

  assignPatientsPath = `/${PATH_STUDENTS}/${PATH_ASSIGN_PATIENTS}`;

  /**
   * The list of students to display in the table.
   */
  selectedStudents: User[] = [];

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
    store: Store,
    userService: UserService,
    patientService: PatientService,
    private dialogService: DialogService,
    private toastService: ToastService
  ) {
    super(store, userService, patientService);
    this.fetchStudents();
    // TODO: open student dialog if the admin is navigating back from Patient Dashboard
    // store
    //   .select(selectStudent)
    //   .pipe(takeUntil(this.onDestroy))
    //   .subscribe((student: User | null) => {
    //     if (student) {
    //       const dialogRef = this.dialogService.open(StudentDialogComponent, {
    //         header: `Viewing Student: ${student.firstNameLastName}`,
    //         data: student,
    //         width: '70%',
    //       });
    //     }
    //   });
  }

  ngOnInit(): void {
    super.ngOnInit();
  }

  ngOnDestroy() {
    this.onDestroy.next();
    this.onDestroy.complete();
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

  openStudentDialog(student: User) {
    const dialogRef = this.dialogService.open(StudentDialogComponent, {
      header: `Viewing Student: ${student.firstNameLastName}`,
      data: student,
      width: '70%',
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
   * Add student object to the "students" array
   *
   * @param res User firebase document containing user information
   */
  addStudent(res: any) {
    const student = new User();
    Object.assign(student, res.data());

    this.students.push(
      new User(res.id, student.email, student.firstName, student.lastName, student.role)
    );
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
   * Update studentPatient document in the firebase
   * Currently work in progress (Need a way to only update the difference between
   * the template patient data and studentPatient data)
   *
   * @param patientUid  identification number for the selected patient template
   * @param data        patient data for the selected patient template
   * @param studentList list of selected students
   * @param col         collection value for the firebase
   */
  // updatePatient(patientUid: string, data: Patient, studentList: string[], col: string) {
  //   let tempObj: Object = {};

  //   // Check if any student is selected
  //   if (studentList.length) {
  //     studentList.forEach((studId) => {
  //       // Checks if student has a assigned studentPatient document
  //       this.patientService.patientDuplicateCheck(studId, patientUid, col).then((res) => {
  //         // Student has a studentPatient document
  //         if (!res.empty) {
  //           res.docs.forEach((doc) => {
  //             tempObj = merge(doc.data(), this.objectDifference(data, doc.data()));
  //             console.log(tempObj);
  //             // Update studentPatient document
  //             // this.patientService.setPatient(doc.id, tempObj, "studentPatients")
  //           });
  //         } else {
  //           alert('patient not available');
  //         }
  //       });
  //     });
  //   } else {
  //     alert('no student was selected');
  //   }

  //   console.log('updatePatient work!');
  // }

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
        const studentArray = this.getStudentsFromFile(fileResult);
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

  // objectDifference(origObj: Object, newObj: Object) {
  //   const changes = (newObj: Object, origObj: Object) => {
  //     let arrayIndexCounter = 0;
  //     return transform(newObj, function (result: any, value, key) {
  //       if (!isEqual(value, origObj[key])) {
  //         const resultKey = isArray(origObj) ? arrayIndexCounter++ : key;
  //         result[resultKey] =
  //           isObject(value) && isObject(origObj[key]) ? changes(value, origObj[key]) : value;
  //       }
  //     });
  //   };
  //   return changes(newObj, origObj);
  // }

  // objectSame(origObj: Object, newObj: Object) {
  //   const changes = (newObj: Object, origObj: Object) => {
  //     let arrayIndexCounter = 0;
  //     return transform(newObj, function (result: any, value, key) {
  //       if (isEqual(value, origObj[key])) {
  //         const resultKey = isArray(origObj) ? arrayIndexCounter++ : key;
  //         result[resultKey] =
  //           isObject(value) && isObject(origObj[key]) ? changes(value, origObj[key]) : value;
  //       }
  //     });
  //   };
  //   return changes(newObj, origObj);
  // }

  /**
   *
   * @param result The string created by the FileReader.
   */
  getStudentsFromFile(result: string) {
    const studentArray: User[] = [];

    // Clear any previous import errors
    this.importErrors = [];

    // Ignore first row, since first row is column headers
    const newStudents = result.split('\r').slice(1);

    newStudents.forEach((studentInfoString) => {
      // Try to add data; if data is not valid, add to errors array
      try {
        const params = studentInfoString
          .split(',')
          .filter((x) => x != '')
          .map((x) => x.trim());
        const student = new User(...params);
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
      const errorString = this.importErrors.join('\n');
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
      forkJoin([
        this.userService.createUserAccount(student),
        this.userService.upsertUserDocument(student),
      ]).subscribe((res) => {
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
      });
    });
  }

  isValidUser(student: User) {
    return student.hasValidEmail;
  }

  get didSelectStudents() {
    return this.selectedStudents.length > 0;
  }
}
