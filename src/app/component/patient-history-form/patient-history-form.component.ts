import { Component, Input, OnInit } from '@angular/core';

// code below from patient-dashboard.component.ts
import { Patient } from '../../type/patient.type';
import { PatientService } from '../../services/patient.service';
import { ActivatedRoute } from '@angular/router';
import { PageComponent } from 'src/app/shared/page.component';
import { Update } from 'src/app/type/update.type';
import { TabComponent } from 'src/app/shared/tab.component';


@Component({
  selector: 'app-patient-history-form',
  templateUrl: './patient-history-form.component.html',
  styleUrls: ['./patient-history-form.component.scss']
})
export class PatientHistoryFormComponent extends TabComponent implements OnInit {
  panelOpenState = false;
  
  @Input() currentPatient = new Patient();

  constructor() { 
    super()
  }

  ngOnInit(): void {
    super.ngOnInit();
  }
}
