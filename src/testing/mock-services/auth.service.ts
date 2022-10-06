import { of, ReplaySubject } from 'rxjs';
import { User } from 'src/app/shared/models/user.model';
import { mockAdminUser } from '../mock-data/users';

export class MockAuthService {
  currentUser: User = mockAdminUser;

  private _currentUser = new ReplaySubject<User>();
  currentUser$ = this._currentUser.asObservable();

  // currentUserSub?: Subscription;

  private _loggedIn = new ReplaySubject<boolean>();
  loggedIn$ = this._loggedIn.asObservable();

  constructor() {
    this._currentUser.next(this.currentUser);
    this._loggedIn.next(true);
  }

  // login(email: string, password: string): Observable<void | UserCredential> {
  //   const auth = getAuth();
  //   return from(signInWithEmailAndPassword(auth, email, password));
  // }

  logout() {
    return of(void 0);
  }

  get hasUser() {
    return true;
  }

  get isCurrentUserAdmin() {
    return true;
  }
}
