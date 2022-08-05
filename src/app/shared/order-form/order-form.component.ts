import { Component, OnInit, Output, EventEmitter, Input } from '@angular/core';
import { UntypedFormBuilder, UntypedFormControl, Validators } from '@angular/forms';
import { ProviderOrder } from 'src/app/types/order.type';
import {Observable} from 'rxjs';
import { Timestamp } from '@firebase/firestore';
import { Medication } from 'src/app/types/medication.type';
import { MedicationService } from 'src/app/services/medication.service';

import {map, startWith} from 'rxjs/operators';
import { DATETIME_INPUT_CONFIG, prnOption, scheduledOption } from 'src/app/global';
import { FormOption } from 'src/app/types/form-option.type';

@Component({
  selector: 'app-order-form',
  templateUrl: './order-form.component.html',
  styleUrls: ['./order-form.component.scss']
})
export class OrderFormComponent implements OnInit {

  /**
   * A ProviderOrder used to prefill the form. For example,
   * if an order is being edited by the user.
   */
  @Input() order?: ProviderOrder;

  /**
   * The list of all medications.
   */
  medications: Medication[] = [];

  /**
   * Observable that emits the list of medication names and IDs.
   */
  filteredOptions: Observable<string[]>;

  /**
   * Form used to hold information about a provider order.
   */
  providerOrderForm = this.fb.group({
    medication: ['', Validators.required],
    route: ['', Validators.required],
    dosage: ['', Validators.required],
    quantity: ['', [Validators.required, Validators.min(0)]],
    type: ['', Validators.required],
    startDate: [''],
    order: [''],
    signature: ['', Validators.required]
  });

  orderTypeOptions: FormOption[] = [
    new FormOption(scheduledOption),
    new FormOption(prnOption),
  ]

  /**
   * Used to emit new order objects up to the parent component.
   */
  @Output() newOrderEvent = new EventEmitter<ProviderOrder>();

  /**
   * Gets all medications from Firestore and initializes the filter for the
   * 'Medication Name' form input.
   * 
   * @param fb FormBuilder used to create the providerOrderForm.
   * @param medService Service used to retrieve medications from Firestore.
   */
  constructor(private fb: UntypedFormBuilder, private medService: MedicationService) { 
    // Get all medications from backend
    medService.getMedications().subscribe(res => {
      this.medications = res.map(item => {
        let med = new Medication();
        let obj = { id: item.payload.doc.id, ...item.payload.doc.data() as object };
        Object.assign(med, obj)
        return med;
      })
    });

    // Set the filteredOptions array to observe any changes in the medication form field,
    //  and change the displayed options accordingly
    this.filteredOptions = this.medicationFormControl.valueChanges.pipe(
      startWith(''),
      map(value => this._filter(value)),
    );
  }

  ngOnInit(): void {
    this.prefillForm();
  }

  /**
   * If the form is specified to be prefilled (for example, when an order is being edited), 
   * set all values in the form to match those of the provided ProviderOrder.
   * ngOnInit must be used to set the form; otherwise, the form's value will be set before
   * the Order object is passed to the OrderForm component.
   */
  prefillForm() {
    // For pre-filling form in OrderEditDialogComponent:
    //  If an order is provided, fill the form fields with their respective values
    if(this.isPrefilled && this.order) {
      const start = this.order.startDate.toDate()
      .toLocaleDateString("en-CA", DATETIME_INPUT_CONFIG)      // "Saturday, 2022-02-26, 19:23"       
      .split(", ")              // ["Saturday", "2022-02-26", "19:23"]
      .slice(1)                 // ["2022-02-26", "19:23"]
      .join("T");               // "2022-02-26T19:23"

      this.providerOrderForm.setValue({
        medication: this.order?.medName + " (" + this.order?.medId + ")",
        route: this.order?.route,
        dosage: this.order?.dosage,
        type: this.order.type,
        startDate: start,
        order: this.order?.order,
        quantity: this.order?.quantity,
        signature: this.order?.signature
      })
    }
  }

  /**
   * 
   * @param value String that specifies what to look for in the medication names or IDs.
   * @returns A list of all medication names and IDs that contain the value. The list contains
   * entries of the form '[Medication Name] ([Medication ID])'.
   */
  private _filter(value: string): string[] {
    if(value != null) {
      const filterValue = value.toLowerCase();
      return this.medications
      .map(
        med => med.name + " (" + med.id + ")"
      )
      .filter(med => med.toLowerCase().includes(filterValue));
    }
    return [];
  }

  /**
   * Retrieves and formats data from the form to put into a ProviderOrder object.
   * 
   * @returns A new ProviderOrder with values taken from the form.
   */
  public getOrderFromForm() {
    // We assume nothing from the providerOrders array can be truly deleted, so use
    //  array length as provider order ID
    let medInfo = this.providerOrderForm.controls.medication.value.split(" ")
    let medId = medInfo.pop().replace(/[\(\)]+/g, "");
    let medName = medInfo.join(" ");

    // Remove whitespace
    const dosage = this.providerOrderForm.value.dosage.trim();
    const order = this.providerOrderForm.value.order.trim();
    const signature = this.providerOrderForm.value.signature.trim();

    // Get times for start date and end date
    const start = this.providerOrderForm.value.startDate;
    let startDate = new Date();
    let endDate = new Date();
    if(this.isScheduled && start) {
      startDate = start;
      endDate = new Date(this.providerOrderForm.value.startDate);
      endDate.setTime( endDate.getTime() + (60*60*1000) );
    }

    // Create variables to use to store pre-filled or default data
    let id, quantityGiven, dateCreated;
    // Set variable values based on whether form is pre-filled or not
    if(this.isPrefilled && this.order) {
      id = this.order.id;
      quantityGiven = this.order.quantityGiven;
      dateCreated = this.order.dateCreated;
    }
    else {
      // Set order ID to be the date in milliseconds
      id = "" + Date.now();
      quantityGiven = 0;
      dateCreated = Timestamp.now();
    }

    return new ProviderOrder(
      id,
      medId,
      medName,
      this.providerOrderForm.value.route,
      dosage,
      this.providerOrderForm.value.quantity,
      quantityGiven,
      this.orderTypeFormControl.value,
      order,
      signature,
      Timestamp.fromDate(startDate),
      Timestamp.fromDate(endDate),
      dateCreated);
  }

  /**
   * Creates a new ProviderOrder from the form and emits the instance to the parent.
   */
  onSubmit() {
    let newOrder = this.getOrderFromForm();
    this.providerOrderForm.reset();

    // Emit the new provider order to provider-charts-tab, which calls addOrder(newOrder)
    this.newOrderEvent.emit(newOrder);
  }

  /**
   * Gets the possible routes associated with the selected medication to display
   * as options in the form.
   */
  get medRoutes(){
    let medName = this.providerOrderForm.controls.medication.value
    if(medName != null) {
      let name = medName.split("(")[0];
      let medIndex = this.medications.findIndex(med => med.name.trim() == name.trim())
      let med = this.medications[medIndex] as Medication
      if(med) {
        let routes = med.getRoutes();
        if(routes.length == 1) {
          this.providerOrderForm.controls.route.setValue(routes[0]);
        }
        return routes;
      }
    }
    return []
  }

  get isPrefilled() {
    return this.order != null;
  }

  get isScheduled() {
    return this.orderTypeFormControl.value == scheduledOption;
  }

  get medicationFormControl(): UntypedFormControl {
    return this.providerOrderForm.controls.medication as UntypedFormControl;
  }

  get orderTypeFormControl(): UntypedFormControl {
    return this.providerOrderForm.controls.type as UntypedFormControl;
  }

  get startDateFormControl(): UntypedFormControl {
    return this.providerOrderForm.controls.startDate as UntypedFormControl;
  }
}