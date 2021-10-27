import { Component, Input, OnInit, SimpleChange } from '@angular/core';

@Component({
  selector: 'app-mar-tab',
  templateUrl: './mar-tab.component.html',
  styleUrls: ['./mar-tab.component.scss']
})
export class MarTabComponent implements OnInit {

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

  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChange){
  }
}
