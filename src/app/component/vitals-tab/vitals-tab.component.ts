import { Component, Input, OnInit } from '@angular/core';
import { TabComponent } from 'src/app/base/tab.component';
import { Vital } from 'src/app/interface/vitals.model';
import { Update } from 'src/app/services/update';

@Component({
  selector: 'app-vitals-tab',
  templateUrl: './vitals-tab.component.html',
  styleUrls: ['./vitals-tab.component.scss']
})
export class VitalsTabComponent extends TabComponent implements OnInit {

  @Input() vitals: Vital[] = [];

  constructor() { 
    super()
  }

  ngOnInit(): void {
  }

}
