import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { homePath, loginPath, patientsPath, aboutUsPath, settingsPath, studentsPath, medicationsPath } from '../global';
import { AuthService } from '../services/auth.service';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-main-nav',
  templateUrl: './main-nav.component.html',
  styleUrls: ['./main-nav.component.scss']
})
export class MainNavComponent implements OnInit {

  // Local constants
  homePath = homePath;
  loginPath = loginPath;
  patientsPath = patientsPath;
  studentsPath = studentsPath;
  medicationsPath = medicationsPath;
  aboutUsPath = aboutUsPath;
  profilePath = settingsPath;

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
