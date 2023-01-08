import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { PatientDashboardTabComponent } from 'src/app/patients/dashboard-page/dashboard-tab/dashboard-tab.component';
import { PatientDashboardStore } from 'src/app/patients/state/dashboard-page.store';

@Component({
  selector: 'app-provider-charts-tab',
  templateUrl: './provider-charts-tab.component.html',
  styleUrls: ['./provider-charts-tab.component.scss'],
})
export class ProviderChartsTabComponent extends PatientDashboardTabComponent implements OnInit {
  constructor(patientStore: PatientDashboardStore, store: Store) {
    super(patientStore, store);
  }
}
