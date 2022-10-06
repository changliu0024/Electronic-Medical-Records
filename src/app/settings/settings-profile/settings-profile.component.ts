import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { SettingsPageComponent } from '../settings-page/settings-page.component';

@Component({
  selector: 'app-settings-profile',
  templateUrl: './settings-profile.component.html',
  styleUrls: ['./settings-profile.component.scss'],
})
export class SettingsProfileComponent extends SettingsPageComponent implements OnInit {
  constructor(store: Store) {
    super(store);
  }

  ngOnInit(): void {}
}
