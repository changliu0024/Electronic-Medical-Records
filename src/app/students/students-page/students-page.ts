import { Component, OnDestroy, OnInit } from '@angular/core';
import { DocumentData, QueryDocumentSnapshot } from 'firebase/firestore';
import { Subscription } from 'rxjs';
import { Patient } from 'src/app/shared/models/patient.model';
import { User } from 'src/app/shared/models/user.model';
import { PageComponent } from 'src/app/shared/page.component';
import { AuthService } from 'src/app/shared/services/auth.service';
import { PatientService } from 'src/app/shared/services/patient.service';
import { UserService } from 'src/app/shared/services/user.service';

/**
 * This component is used primarily for routing. It displays other pages
 * within the StudentsModule based on the URL through the <router-outlet> tag.
 */
@Component({
  selector: 'app-students-home-page',
  template: `<router-outlet></router-outlet>`,
  styles: [],
})
export class StudentsPageComponent extends PageComponent implements OnInit, OnDestroy {
  studentsSubscription?: Subscription;

  students: User[] = [];
  patients: Patient[] = [];

  constructor(
    public authService: AuthService,
    public userService: UserService,
    public patientService: PatientService
  ) {
    super(authService);
  }

  ngOnInit(): void {}

  /**
   * Unsubscribes from all subscriptions.
   */
  ngOnDestroy(): void {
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
}
