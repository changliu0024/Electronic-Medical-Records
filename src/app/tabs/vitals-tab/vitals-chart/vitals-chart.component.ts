/**
 * vitals-chart.component.ts
 * 
 * Echarts Options Documentation: https://echarts.apache.org/en/option.html#title
 */

import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { Vital } from 'src/app/types/vitals.type';
import { EChartsOption } from 'echarts';

@Component({
  selector: 'app-vitals-chart',
  templateUrl: './vitals-chart.component.html',
  styleUrls: ['./vitals-chart.component.scss']
})
export class VitalsChartComponent implements OnInit {

  options: EChartsOption = {};
  selectedVital: string = "Heart Rate";

  @Input() data: Vital[] = [];
  @Input() viewableVitals: string[] = [];

  displayedData: any = {}

  ddata = {};

  constructor() { 
    this.ddata = {
      labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
      datasets: [
        {
          label: 'First Dataset',
          data: [65, 59, 80, 81, 56, 55, 40]
        },
      ]
    }
  }

  ngOnInit(): void {
    // this.configChart();
  }

  ngOnChanges() {
    // this.configChart();
  }

  changeView() {
    // this.configChart();
  }

  configChart() {
    if (this.data.length > 0) {
      // Filter out deleted vitals
      let filteredVitals = this.data.filter((vital) => !vital.deleted)

      // Get dates as string for x-axis
      let dates = filteredVitals.map((vital) => new Date(vital.date.seconds * 1000).toDateString())

      // Default vital to view is heart rate
      let currentVital = "heartRate";
      let currentVitalUnit = "bpm";

      // Instantiate boundaries of data - lower and upper bounds
      //  indicate the boundaries of the normal levels of each vital.
      //  Maximum/minimum indicates the highest/lowest the vital can possibly go (or
      //  be displayed on the chart).
      let currentVitalLowerBound = 0;
      let currentVitalUpperBound = 0;
      let currentVitalMin = 0;
      let currentVitalMax = 0;

      // Get desired data type, corresponding normal levels, and min/max for y-axis
      switch(this.selectedVital) {
        case "Heart Rate": 
          currentVital = "heartRate";
          currentVitalUnit = "bpm";
          currentVitalLowerBound = 40;
          currentVitalUpperBound = 100;
          currentVitalMin = 0;
          currentVitalMax = 120;
          break;
        case "Oxygen Saturation": 
          currentVital = "oxySat";
          currentVitalUnit = "%";
          currentVitalLowerBound = 92;
          currentVitalUpperBound = 100;
          currentVitalMin = 70;
          currentVitalMax = 100;
          break;
        case "Respirations": 
          currentVital = "respirations";
          currentVitalUnit = ""
          currentVitalLowerBound = 12;
          currentVitalUpperBound = 25;
          currentVitalMin = 0;
          currentVitalMax = 50;
          break;
        case "Temperature": 
          currentVital = "temp"; 
          currentVitalUnit = "°C";
          currentVitalLowerBound = 36.1;
          currentVitalUpperBound = 37.2;
          currentVitalMin = 32.2;
          currentVitalMax = 42.2;
          break;
        case "Systolic BP": 
          currentVital = "systolic"; 
          currentVitalUnit = "mm Hg";
          currentVitalLowerBound = 180;
          currentVitalUpperBound = 180;
          currentVitalMin = 100;
          currentVitalMax = 200;
          break;
        case "Diastolic BP": 
          currentVital = "diastolic"; 
          currentVitalUnit = "mm Hg";
          currentVitalLowerBound = 60;
          currentVitalUpperBound = 100;
          currentVitalMin = 0;
          currentVitalMax = 140;
          break;
        default: 
          currentVital = "";
          currentVitalUnit = "";
          currentVitalLowerBound = 0;
          currentVitalUpperBound = 100;
          currentVitalMin = 0;
          currentVitalMax = 100;
      }

      let unit = currentVitalUnit == "" ? "" : " (" + currentVitalUnit + ")"

      // Get specific property from data based on user's selection
      let dataset = filteredVitals.map((vital) => vital[currentVital as keyof Vital] as number)

      this.setDisplayedData(dates, dataset);

      // Initialize chart options
      // this.options = {
      //   xAxis: {
      //     type: 'category',
      //     name: "Date/Time",
      //     nameLocation: "end",
      //     data: dates,
      //   },
      //   yAxis: {
      //     type: 'value',
      //     name: this.selectedVital + unit,
      //     nameLocation: 'end',
      //     min: currentVitalMin,
      //     max: currentVitalMax
      //   },
      //   tooltip: {
      //     trigger: 'axis',
      //     formatter: (params: any) => {
      //       params = params[0];
      //       return params.name + ' : ' + params.value + currentVitalUnit;
      //     },
      //     axisPointer: {
      //       animation: false
      //     }
      //   },
      //   series: [
      //     {
      //       data: dataset,
      //       type: 'line',
      //       // Boundary lines for vital
      //       markLine: {
      //         data: [
      //           {name: 'Upper', yAxis: currentVitalUpperBound},
      //           {name: 'Lower', yAxis: currentVitalLowerBound}
      //         ],
      //         lineStyle: {
      //           color: 'red'
      //         },
      //         // Remove arrow at the end of the line
      //         symbol: ['none', 'none']
      //       }
      //     }
      //   ]
      // };
    }
  }

  setDisplayedData(labels: string[], datasets: number[]) {
    this.displayedData = {
      labels: labels,
      datasets: datasets,
    }
  }

  get hasData(): boolean {
    return this.data.length > 0;
  }

}
