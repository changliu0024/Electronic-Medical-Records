import { Component, Input, OnInit } from '@angular/core';
import { PatientDashboardTabComponent } from 'src/app/pages/patient-dashboard/tab.component';
import { PrnOrder } from 'src/app/types/provider-order.type';
import { ProgressNote } from 'src/app/types/progress-note.type';
import { Patient } from 'src/app/types/patient.type';
import { PatientDashboardStore } from 'src/app/pages/patient-dashboard/state/patient-dashboard.store';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-provider-charts-tab',
  templateUrl: './provider-charts-tab.component.html',
  styleUrls: ['./provider-charts-tab.component.scss'],
})
export class ProviderChartsTabComponent extends PatientDashboardTabComponent implements OnInit {
  @Input() providerOrders: PrnOrder[] = [];
  @Input() progressNotes: ProgressNote[] = [];
  @Input() historyAndPhysical: Patient = new Patient();

  constructor(patientStore: PatientDashboardStore, authService: AuthService) {
    super(patientStore, authService);
  }
}
