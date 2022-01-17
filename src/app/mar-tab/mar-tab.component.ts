import { Component, Input, OnInit, SimpleChange } from '@angular/core';
import { Appointment, MarService } from '../services/mar.service';


@Component({
  selector: 'app-mar-tab',
  templateUrl: './mar-tab.component.html',
  styleUrls: ['./mar-tab.component.scss'],
  providers: [MarService]
})
export class MarTabComponent implements OnInit {

  appointments: Appointment[];
  // currentDate is s|n|D because there will be compilation errors
  // if it is only Date. No idea why; maybe TypeScript issue?
  currentDate : string|number|Date = new Date();

  constructor(service: MarService) { 
    this.appointments = service.getAppointments();
  }
  columns: string[] = [
    "drug",
    "info",
    "doctor"
  ];

  @Input() data: any[] = [
    {medicationName: "Neomycin/Polymyxin/Hc Ot 1% Sol",
    dosage: "12 drops daily",
    phys: "Anthoy Ruck"}
  ];


  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChange){
  }
}
