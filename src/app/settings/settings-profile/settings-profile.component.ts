import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/shared/services/auth.service';
import { SettingsComponent } from '../settings/settings.component';

@Component({
  selector: 'app-settings-profile',
  templateUrl: './settings-profile.component.html',
  styleUrls: ['./settings-profile.component.scss'],
})
export class SettingsProfileComponent extends SettingsComponent implements OnInit {
  constructor(authService: AuthService) {
    super(authService);
  }

  ngOnInit(): void {}
}
