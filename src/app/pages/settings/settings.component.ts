import { Component, OnInit } from '@angular/core';
import { settingsGeneralPath, settingsHelpPath, settingsProfilePath } from 'src/app/global';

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

  constructor() { }

  ngOnInit(): void {
  }

}
