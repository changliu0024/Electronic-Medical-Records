import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { PATH_HOME, PATH_LOGIN, PATH_PATIENTS, PATH_ABOUT_US, PATH_SETTINGS, PATH_STUDENTS, PATH_MEDICATIONS } from '../global';
import { AuthService } from '../services/auth.service';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-main-nav',
  templateUrl: './main-nav.component.html',
  styleUrls: ['./main-nav.component.scss']
})
export class MainNavComponent implements OnInit {

  // Local constants
  homePath = PATH_HOME;
  loginPath = PATH_LOGIN;
  patientsPath = PATH_PATIENTS;
  studentsPath = PATH_STUDENTS;
  medicationsPath = PATH_MEDICATIONS;
  aboutUsPath = PATH_ABOUT_US;
  profilePath = PATH_SETTINGS;

  loggedIn: Observable<boolean>;

  constructor(private authService: AuthService,
    private userService: UserService) { 
    this.loggedIn = authService.loggedIn$;
  }

  ngOnInit(): void {
  }

  logout() {
    this.authService.logout();
  }

  get isAdmin() {
    return this.userService.isCurrentUserAdmin;
  }
}
