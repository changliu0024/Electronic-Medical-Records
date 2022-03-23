/**
 * MedDialog component
 * 
 * Customizable dialog to use in the Medication List page.
 * Template renders differently depending on the dialog type (create med, update med, delete med).
 * Depending on the dialog type, carry out different actions as well.
 */

import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroupDirective, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormOption } from 'src/app/type/form-option.type';
import { Medication } from 'src/app/type/medication.type';
import { ActionName, TableEvent } from 'src/app/type/table-action.enum';
import { MedicationService } from 'src/app/services/medication.service';
import { uniqueEntryValidator } from 'src/app/shared/unique-entry.directive';

export interface RouteForm {
  routeName: string;
  otherName: string;
}

@Component({
  selector: 'app-med-dialog',
  templateUrl: './med-dialog.component.html',
  styleUrls: ['./med-dialog.component.scss']
})
export class MedDialogComponent implements OnInit {

  @ViewChild('documentEditForm') documentEditForm!: FormGroupDirective; 

  // List of medication ids passed from parent (medication-list) to validate id input
  ids: string[] = [];

  // Form group for the dialog's form
  medForm = this.fb.group({
    name: ['', Validators.required],
    id: ['', [Validators.required, Validators.minLength(4)]],
    routes: this.fb.array([], [Validators.required, Validators.minLength(1)]),
  });

  // List of medication administration routes
  routes = [
    new FormOption("im", "IM"),
    new FormOption("inhalation", "Inhalation"),
    new FormOption("iv", "IV"),
    new FormOption("ns", "NS"),
    new FormOption("oral", "Oral"),
    new FormOption("sl", "SL"),
    new FormOption("sq", "SQ"),
    new FormOption("topical", "Topical"),
    new FormOption("other", "Other"),
  ]
  
  
  /**
   * Dialog type
   * 
   * Specifies the content to render within the dialog. Three types:
   *  o Add
   *  o Edit
   *  o Delete
   */
  
  type: string = "";
  title: string = ""; // Title of the dialog box
  btnLabel: string = ""; // Text in the form's submit button

  // Local variable representation of ActionName enum; allows us to use
  // the enum in the template file
  action = ActionName;

  // Medication that is being added/edited/deleted
  med: Medication = new Medication();

  constructor(
    public dialogRef: MatDialogRef<MedDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: TableEvent,
    private medService: MedicationService,
    private fb: FormBuilder
  ) { }

  /**
   * ngOnInit
   * 
   * Assigns the dialog's properties values based on the action passed to it.
   */
  ngOnInit(): void {
    // Split the passed data into the medication and the list of medication IDs
    let obj = this.data.data as {medication: Medication, ids: string[]}
    Object.assign(this.med, obj.medication);

    switch(this.data.action.name) {
      case ActionName.Add: {
        this.type = ActionName.Add;
        this.title = "New Medication";
        this.btnLabel = "Add";
        this.ids = obj.ids;
        this.addRoute();    // Add a route to routes FormArray
        break;
      }
      case ActionName.Edit: {
        this.type = ActionName.Edit;
        this.title = "Edit Medication";
        this.btnLabel = "Update";
        this.medForm.get("id")?.setValue(this.med.id);
        this.medForm.get("name")?.setValue(this.med.name);

        // Set route controls
        this.med.getRoutes().forEach((route) => {
          this.addRoute(route);
        })

        break;
      }
      case ActionName.Delete: {
        this.type = ActionName.Delete;
        this.title = "Delete Medication";
        this.btnLabel = "Delete";
        break;
      }
      default: {
        this.title = "Error";
      }
    }

    // Add validator to medication id to ensure it is unique
    this.medForm.controls['id'].addValidators([uniqueEntryValidator(this.ids)]);
  }

  /**
   * 
   * addRoute
   * 
   * @param name route name as string
   * 
   * Adds a route FormControl to the routes FormArray. Default values are empty strings,
   * but if name is specified, the FormControls will be pre-filled based on the name.
   * If name is "Other - ...", with the "..." being a custom route string, then the 
   * otherName FormControl will be set to whatever "..." is.
   */
  addRoute(name?: string) {
    // Defaults for a route that has not been filled in
    let rName = "";
    let oName = "";
    let disabled = true;

    // Get route name; if route name is "Other", get other name as well
    if(name) {
      let routeNames = name.split(' - ');
      rName = routeNames[0];

      if(rName == "Other") {
        if(routeNames.length > 1) {
          oName = routeNames[1];
        }
        disabled = false;
      } 
    }

    // Create form group to push to form array
    const routeForm = this.fb.group({ 
      routeName: [rName, Validators.required],
      otherName: [{value: oName, disabled: disabled}]
    });
    this.routesFormArray.push(routeForm);
  }

  /**
   * 
   * deleteRoute
   * 
   * @param routeIndex the index of the route FormControl in the FormArray
   * 
   * Deletes the FormControl at the specified index.
   */
  deleteRoute(routeIndex: number) {
    this.routesFormArray.removeAt(routeIndex);
  }

  /**
   * 
   * routeChanged
   * 
   * @param fg FormGroup passed from template (assumed to be the FormGroups added to routes FormArray)
   * 
   * Enables the secondary input if user selects "Other" as the route.
   */
  routeChanged(fg: AbstractControl) {
    if(this.isOther(fg)) {
      fg.get('otherName')?.enable();
    }
    else {
      fg.get('otherName')?.disable();
      fg.get('otherName')?.setValue('');
    }
  }

  /**
   * 
   * @param fg FormGroup (assumed to be the FormGroups added to routes FormArray)
   * @returns true if routeName control is "Other"; false otherwise
   */
  isOther(fg: AbstractControl) {
    return fg.get('routeName')?.value == "Other";
  }

  /**
   * onSubmit
   * 
   * Calls an add/update/delete function based on the type of dialog that is open.
   */
  onSubmit(): void {
    switch(this.type) {
      case ActionName.Add:
        this.addMedication();
        break;
      case ActionName.Edit:
        this.updateMedication();
        break;
      case ActionName.Delete:
        this.deleteMedication();
        break;
      default:
        console.error("MedDialog error: No action specified!")
    }
  }

  /**
   * 
   * getRoutes
   * 
   * @returns array of routes as strings
   * 
   * Gets the RouteForm objects from the routes FormArray and
   * transforms them into strings.
   * If the route name is "Other" and the other route name is "...",
   * then they will be combined into one string: "Other - ..."
   */
  getRoutes(): string[] {
    let routeObjs = this.medForm.get('routes')?.value
    let routeStr = "";
    let routes: string[] = []

    routes = routeObjs.map((obj: RouteForm) => {
      routeStr = obj.routeName;
      if(routeStr == "Other") {
        routeStr += " - " + obj.otherName
      }
      return routeStr;
    })

    return routes;
  }

  /**
   * addMedication
   * 
   * Sets the empty Medication object's properties to the current values
   * in the form group and passes the updated object to the MedicationService.
   * Closes the dialog.
   */
  addMedication(): void {
    this.med.id = this.medForm.get('id')?.value
    this.med.name = this.medForm.get('name')?.value
    this.med.routes = this.getRoutes();

    this.medService.createMedication(this.med)
    this.dialogRef.close();
  }


  /**
   * updateMedication
   * 
   * Sets the (nonempty) Medication object's properties to the current values
   * in the form group and passes the updated object to the MedicationService.
   * The ID is not changed, since we want to update and not create a new object.
   * Closes the dialog.
   */
  updateMedication(): void {
    this.med.name = this.medForm.get('name')?.value
    this.med.routes = this.getRoutes();
    this.medService.updateMedication(this.med);
    this.dialogRef.close();
  }


  /**
   * deleteMedication
   * 
   * Passes the current medication's ID to the MedicationService for deletion.
   * Closes the dialog.
   */
  deleteMedication(): void {
    this.medService.deleteMedication(this.med.id);
    this.dialogRef.close();
  }

  get routesFormArray(): FormArray {
    return this.medForm.controls["routes"] as FormArray;
  }
}
