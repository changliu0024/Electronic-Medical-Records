import { Component, Input, OnInit } from '@angular/core';
import { TabComponent } from 'src/app/base/tab.component';
import { ActionName, TableAction, TableEvent } from 'src/app/interface/table-action.model';
import { TableColumn } from 'src/app/interface/table-column.model';
import { Vital } from 'src/app/interface/vitals.model';
import { Update } from 'src/app/services/update';

@Component({
  selector: 'app-vitals-tab',
  templateUrl: './vitals-tab.component.html',
  styleUrls: ['./vitals-tab.component.scss']
})
export class VitalsTabComponent extends TabComponent implements OnInit {

  // Vitals table configurations
  // The TableColumn configurations for Vitals is different - the "cell" function returns an object
  // containing the vital value and a boolean indicating whether that vital is within a normal range
  // or not. The emr-table component uses this information to decide whether to display the vital
  // in red or not. 
  public columns: TableColumn[] = [
    new TableColumn("Day/Time", "date",
      (element: Vital) => {
        return {vital: element.date.toDate(), normal: true}
      }
    ),
    new TableColumn("Heart Rate", "heartRate",
      (element: Vital) => { return {vital: element.heartRate, normal: element.isHeartRateWithinNormalRange()} }),
    new TableColumn("Oxygen saturation", "oxySat", 
      (element: Vital) => { return {vital: element.oxySat, normal: element.isOxySatWithinNormalRange()} }),
    new TableColumn("Respirations", "respirations",
      (element: Vital) => { return {vital: element.respirations, normal: element.isRespirationsWithinNormalRange()} }),
    new TableColumn("Temperature", "temperature",
      (element: Vital) => { return {vital: element.temp, normal: element.isTempWithinNormalRange()} }),    
    new TableColumn("Systolic", "systolic",
      (element: Vital) => { return {vital: element.systolic, normal: element.isSystolicWithinNormalRange()} }),    
    new TableColumn("Diastolic", "diastolic",
      (element: Vital) => { return {vital: element.diastolic, normal: element.isDiastolicWithinNormalRange()} }),
    ];

  public actions: TableAction[] = [
    new TableAction("Edit", "edit"),
    new TableAction("Delete", "delete"),
  ];
  public viewableVitals: string[] = ["Heart Rate", "Oxygen Saturation", "Respirations", "Temperature", "Systolic BP", "Diastolic BP"];

  @Input() vitals: Vital[] = [];

  constructor() {
    super();
  }

  ngOnInit(): void {
  }

  addVital(vital: Vital) {
    this.vitals.push(vital);
    this.updateVitals();
  }

  editVital() {
    console.log("Edit")
  }

  toggleDelete(vital: Vital) {
    vital.deleted = !vital.deleted;
  }

  onActionClick(event: TableEvent) {
    if(event.action.name == ActionName.Edit) {

    }
    else if(event.action.name == ActionName.Delete) {
      let tempVital = new Vital();
      Object.assign(tempVital, event.data);
      let vitalToChange = this.vitals.find(v => v.date === tempVital.date) as Vital;
      this.toggleDelete(vitalToChange);
    }

    this.updateVitals();
  }

  updateVitals(): void {
    // Merge vitals array with empty array - this triggers the
    //  ngOnChanges() in the emr-table component, since pushing to an
    //  array is not seen as a change by onChanges()
    this.vitals = ([] as any[]).concat(this.vitals);
    this.updatePatient("vitals", this.vitals);
  }
}
