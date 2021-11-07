import { Component, Input, OnInit } from '@angular/core';
import { TabComponent } from 'src/app/base/tab.component';
import { TableColumn } from 'src/app/interface/table-column.model';
import { Vital } from 'src/app/interface/vitals.model';
import { Update } from 'src/app/services/update';

@Component({
  selector: 'app-vitals-tab',
  templateUrl: './vitals-tab.component.html',
  styleUrls: ['./vitals-tab.component.scss']
})
export class VitalsTabComponent extends TabComponent implements OnInit {

  // Provider order table configurations
  public columns: TableColumn[] = [
    new TableColumn("Day/Time", "date",
      (element: any) => {
        return element.date.toDate()
      }
    ),
    new TableColumn("Heart Rate", "heartRate",
      (element: any) => `${element['heartRate']}`),
    new TableColumn("Oxygen saturation", "oxySat", 
      (element: any) => `${element['oxySat']}`),
    new TableColumn("Respirations", "respirations",
      (element: any) => `${element['respirations']}`),
    new TableColumn("Temperature", "temperature",
      (element: any) => `${element['temp']}`),
  ];

  public actions: string[] = ["edit", "delete"];
  public viewableVitals: string[] = ["Heart Rate", "Oxygen Saturation", "Respirations", "Temperature"];

  @Input() vitals: Vital[] = [];

  constructor() { 
    super()
  }

  ngOnInit(): void {
  }

  addVital(vital: Vital) {
    this.vitals.push(vital);
    this.updateVitals()
  }

  updateVitals(): void {
    // Merge vitals array with empty array - this triggers the
    //  ngOnChanges() in the emr-table component, since pushing to an
    //  array is not seen as a change by onChanges()
    this.vitals = ([] as any[]).concat(this.vitals);
    this.updatePatient("vitals", this.vitals);
  }


}
