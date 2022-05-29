import { Component, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { changePasswordPath, settingsGeneralPath, settingsHelpPath, settingsProfilePath } from 'src/app/global';
import { UserService } from 'src/app/services/user.service';
import { User } from 'src/app/types/user.type';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent implements OnInit {

  // Local constants
  profilePath = settingsProfilePath;
  generalPath = settingsGeneralPath;
  helpPath = settingsHelpPath;
  changePasswordPath = '/' + changePasswordPath;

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
