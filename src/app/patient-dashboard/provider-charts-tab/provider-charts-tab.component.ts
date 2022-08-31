import { Component, Input, OnInit } from '@angular/core';
import { PatientDashboardTabComponent } from 'src/app/patient-dashboard/dashboard-tab/dashboard-tab.component';
import { PatientDashboardStore } from 'src/app/patient-dashboard/state/patient-dashboard.store';
import { AuthService } from 'src/app/shared/services/auth.service';

@Component({
  selector: 'app-provider-charts-tab',
  templateUrl: './provider-charts-tab.component.html',
  styleUrls: ['./provider-charts-tab.component.scss'],
})
export class ProviderChartsTabComponent extends PatientDashboardTabComponent implements OnInit {
  constructor(patientStore: PatientDashboardStore, authService: AuthService) {
    super(patientStore, authService);
  }
}
