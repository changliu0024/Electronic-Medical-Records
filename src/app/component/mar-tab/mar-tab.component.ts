import { Component, Input, OnInit, SimpleChange } from '@angular/core';
import { TabComponent } from 'src/app/shared/tab.component';
import { Appointment } from '../../services/mar.service';


@Component({
  selector: 'app-mar-tab',
  templateUrl: './mar-tab.component.html',
  styleUrls: ['./mar-tab.component.scss'],
})
export class MarTabComponent extends TabComponent implements OnInit {

  // currentDate is s|n|D because there will be compilation errors
  // if it is only Date. No idea why; maybe TypeScript issue?
  currentDate : string|number|Date = new Date();
  showCurrentTimeIndicator : boolean = true;
  shadeUntilCurrentTime : boolean = true;

  constructor() { 
    super();
  }
  columns: string[] = [
    "drug",
    "info",
    "doctor"
  ];

  @Input() apts: Appointment[] = [];


  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChange){
  }

  updateMar(): void {
    // Merge vitals array with empty array - this triggers the
    //  ngOnChanges() in the emr-table component, since pushing to an
    //  array is not seen as a change by onChanges()
    this.apts = ([] as any[]).concat(this.apts);
    this.updatePatient("vitals", this.apts);
  }
}
