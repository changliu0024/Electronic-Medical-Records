import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { homePath, loginPath, usersPath, patientsPath, aboutUsPath, settingsPath } from '../global';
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
  usersPath = usersPath;
  patientsPath = patientsPath;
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
    return this.userService.isCurrentUserAdmin();
  }
}
