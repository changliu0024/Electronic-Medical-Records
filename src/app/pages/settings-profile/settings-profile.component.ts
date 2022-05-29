import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/services/user.service';
import { SettingsComponent } from '../settings/settings.component';

@Component({
  selector: 'app-settings-profile',
  templateUrl: './settings-profile.component.html',
  styleUrls: ['./settings-profile.component.scss']
})
export class SettingsProfileComponent extends SettingsComponent implements OnInit {

  constructor(userService: UserService) {
    super(userService);
  }

  ngOnInit(): void {
  }

}
