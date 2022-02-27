import { Component, OnInit, Output, EventEmitter, Input, Provider } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Order } from 'src/app/type/appointment.type';
import {Observable} from 'rxjs';
import { Timestamp } from '@firebase/firestore';
import { Medication } from 'src/app/type/medication.type';
import { MedicationService } from 'src/app/services/medication.service';

import {map, startWith} from 'rxjs/operators';


@Component({
  selector: 'app-order-form',
  templateUrl: './order-form.component.html',
  styleUrls: ['./order-form.component.scss']
})
export class OrderFormComponent implements OnInit {
  // --- begin autcomplete tutorial ---
  medications: Medication[] = [];
  filteredOptions!: Observable<string[]>; // TODO: scrumbag needs to remove "!"
  // --- end autcomplete tutorial ---
  providerOrderForm = this.fb.group({
    medication: ['', Validators.required],
    dosage: ['', Validators.required],
    startDate: ['', Validators.required],
    endDate: ['', Validators.required],
    order: ['', Validators.required],
    signature: ['', Validators.required]
  });

  constructor(private fb: FormBuilder,
    private medService: MedicationService) { }

  ngOnInit(): void {
    this.medService.getMedications().subscribe(res => {
      this.medications = res.map(item => {
        let med = new Medication();
        let obj = { id: item.payload.doc.id, ...item.payload.doc.data() as object };
        Object.assign(med, obj)
        return med;
      })
    })
    // --- begin autcomplete tutorial ---
    this.filteredOptions = this.providerOrderForm.get("medication")!.valueChanges.pipe(
      startWith(''),
      map(value => this._filter(value)),
    );
    // --- end autcomplete tutorial ---
  }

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

  @Output() newOrderEvent = new EventEmitter<Order>();

  addNewOrder() {
    // We assume nothing from the providerOrders array can be truly deleted, so use
    //  array length as provider order ID
    let medInfo = this.providerOrderForm.controls.medication.value.split(" ")
    let medId = medInfo.pop().replace(/[\(\)]+/g, "");
    let medName = medInfo.join(" ");

    let newOrder = new Order(
      medId,
      medName,
      this.providerOrderForm.value.dosage,
      this.providerOrderForm.value.order,
      this.providerOrderForm.value.signature,
      Timestamp.fromDate(new Date(this.providerOrderForm.value.startDate)),
      Timestamp.fromDate(new Date(this.providerOrderForm.value.endDate)),
      true, 
      false);

    this.providerOrderForm.reset();

    // Emit the new provider order to provider-charts-tab, which calls addOrder(newOrder)
    this.newOrderEvent.emit(newOrder);
  }

  get medRoute(){
    let medName = this.providerOrderForm.controls.medication.value
    if(medName != null) {
      let name = medName.split("(")[0];
      let medIndex = this.medications.findIndex(med => med.name.trim() == name.trim())
      let med = this.medications[medIndex] as Medication
      if(med) {
        return med.route;
      }
    }
    return "N/A"
  }
}