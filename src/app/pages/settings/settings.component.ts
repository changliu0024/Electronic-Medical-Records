import { Component, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { PATH_CHANGE_PASSWORD, PATH_SETTINGS_GENERAL, PATH_SETTINGS_HELP, PATH_SETTINGS_PROFILE } from 'src/app/global';
import { UserService } from 'src/app/services/user.service';
import { User } from 'src/app/types/user.type';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent implements OnInit {

  // Local constants
  profilePath = PATH_SETTINGS_PROFILE;
  generalPath = PATH_SETTINGS_GENERAL;
  helpPath = PATH_SETTINGS_HELP;
  changePasswordPath = '/' + PATH_CHANGE_PASSWORD;

  currentUserSub: Subscription;
  currentUser?: User;

  constructor(private userService: UserService) { 
    this.currentUserSub = userService.currentUser$.subscribe((user: User) => {
      this.currentUser = user;
    })
  }

  ngOnInit(): void {
  }

  ngOnDestroy(): void {
    this.currentUserSub.unsubscribe();
  }

}
