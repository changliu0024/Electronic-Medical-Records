import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { Vital } from 'src/app/interface/vitals.model';
import { EChartsOption } from 'echarts';

@Component({
  selector: 'app-vitals-chart',
  templateUrl: './vitals-chart.component.html',
  styleUrls: ['./vitals-chart.component.scss']
})
export class VitalsChartComponent implements OnInit {

  options: EChartsOption = {};

  @Input() chartData: Vital[] = [];

  constructor() { }

  ngOnInit(): void {
    this.setOptions();
  }

  ngOnChanges(changes: SimpleChanges) {
    this.setOptions();
  }

  setOptions() {
    if (this.chartData.length > 0) {
      // Filter out deleted vitals
      let filteredVitals = this.chartData.filter((vital) => !vital.deleted)

      // Get dates for x-axis
      let dates = filteredVitals.map((vital) => vital.date.toDate().toDateString())

      // Get data for y-axis
      let temps = filteredVitals.map((vital) => vital.temp)

      // Initialize chart options
      this.options = {
        xAxis: {
          type: 'category',
          // boundaryGap: false,
          data: dates
        },
        yAxis: {
          type: 'value'
        },
        tooltip: {
          trigger: 'axis',
          formatter: (params: any) => {
            params = params[0];
            return params.name + ' : ' + params.value;
          },
          axisPointer: {
            animation: false
          }
        },
        series: [{
          data: temps,
          type: 'line',
        }]
      };
    }
  }

}
