import { Component, Input, OnInit } from '@angular/core';
import { VITALS_FIELD } from 'src/app/global';
import { UserService } from 'src/app/services/user.service';
import { TabComponent } from 'src/app/shared/tab.component';
import { ActionName, TableAction, TableEvent } from 'src/app/types/table-action.enum';
import { TableColumn } from 'src/app/types/table-column.type';
import { Vital } from 'src/app/types/vitals.type';

@Component({
  selector: 'app-vitals-tab',
  templateUrl: './vitals-tab.component.html',
  styleUrls: ['./vitals-tab.component.scss']
})
export class VitalsTabComponent extends TabComponent implements OnInit {

  // Vitals table configurations

  /**
   * The TableColumn configurations for Vitals is different from other components' TableColumn configurations.
   * The "cell" function returns an object containing the vital value and a boolean indicating whether that 
   * vital is within a normal range or not. The emr-table component uses this information to decide whether to 
   * display the vital in red or not. 
   */
  columns: TableColumn[] = [
    new TableColumn("Day/Time", "date",
      (element: Vital) => {
        return {vital: this.getDateString(element.date.toDate()), normal: true}
      }
    ),
    new TableColumn("Heart Rate (bpm)", "heartRate",
      (element: Vital) => { return {vital: element.heartRate, normal: element.isHeartRateWithinNormalRange()} }),
    new TableColumn("Oxygen saturation (%)", "oxySat", 
      (element: Vital) => { return {vital: element.oxySat, normal: element.isOxySatWithinNormalRange()} }),
    new TableColumn("Oxygen", "oxygen",
      (element: Vital) => { return {vital: element.oxygen, normal: true} }),
    new TableColumn("Respirations", "respirations",
      (element: Vital) => { return {vital: element.respirations, normal: element.isRespirationsWithinNormalRange()} }),
    new TableColumn("Temperature (°C)", "temperature",
      (element: Vital) => { return {vital: element.temp, normal: element.isTempWithinNormalRange()} }),    
    new TableColumn("Systolic", "systolic",
      (element: Vital) => { return {vital: element.systolic, normal: element.isSystolicWithinNormalRange()} }),    
    new TableColumn("Diastolic", "diastolic",
      (element: Vital) => { return {vital: element.diastolic, normal: element.isDiastolicWithinNormalRange()} }),
    ];

  /**
   * Actions to pass to the Vitals emr-table.
   */
  actions: TableAction[] = [
    new TableAction("Edit", "edit"),
    new TableAction("Delete", "delete", "Undo Delete", "undo"),
  ];
  
  /**
   * Vitals that can be viewed in the Vitals chart.
   */
  viewableVitals: string[] = ["Heart Rate", "Oxygen Saturation", "Respirations", "Temperature", "Systolic BP", "Diastolic BP"];

  @Input() vitals: Vital[] = [];

  constructor(private userService: UserService) {
    super();
  }

  ngOnInit(): void {
  }

  /**
   * 
   * @param vital The Vital object to add to the patient's vitals array.
   */
  addVital(vital: Vital) {
    this.vitals.push(vital);
    this.updateVitals();
  }

  editVital() {
    console.log("Edit")
  }

  /**
   * Interprets the event passed by the user clicking a button in the table.
   * Essentially, it calls a specific function based on the button pressed.
   * 
   * @param event Specifies the action to carry out and the Vital object to act upon.
   */
  handleAction(event: TableEvent) {
    if(event.action.name == ActionName.Edit) {
      // TODO: implement dialog to edit
    }
    else if(event.action.name == ActionName.Delete) {
      this.deleteVital(event.data as Vital)
    }

    this.updateVitals();
  }

  /**
   * Deletes a Vital from the local vitals array if the user has the admin role.
   * If the user is not an admin, the function toggles the 'deleted' property of
   * the Vital object.
   * 
   * @param vital The Vital to delete.
   */
  deleteVital(vital: Vital): void {
    if(this.isAdmin) {
      this.vitals = this.vitals.filter(v => v != vital);
    }
    else {
      this.toggleDelete(vital);
    }
  }

  /**
   * Merges the vitals array with an empty array - this triggers the
   * ngOnChanges() in the emr-table component, since pushing to an
   * array is not seen as a change by onChanges().
   */
  updateVitals(): void {
    this.vitals = ([] as any[]).concat(this.vitals);
    this.updatePatient(VITALS_FIELD, this.vitals);
  }

  /**
   * @returns Whether or not current user has admin role
   */
  get isAdmin(): boolean {
    return this.userService.isCurrentUserAdmin;
  }
}
