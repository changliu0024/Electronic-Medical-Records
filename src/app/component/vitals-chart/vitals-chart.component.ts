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
  selectedProp: string = "Heart Rate";

  @Input() chartData: Vital[] = [];
  @Input() views: string[] = [];

  constructor() { }

  ngOnInit(): void {
    this.setOptions();
  }

  ngOnChanges(changes: SimpleChanges) {
    this.setOptions();
  }

  changeView() {
    this.setOptions();
  }

  setOptions() {
    if (this.chartData.length > 0) {
      // Filter out deleted vitals
      let filteredVitals = this.chartData.filter((vital) => !vital.deleted)

      // Get dates for x-axis
      let dates = filteredVitals.map((vital) => vital.date.toDate().toDateString())

      // Get data for y-axis
      let targetProp = "heartRate"
      switch(this.selectedProp) {
        case "Oxygen Saturation": targetProp = "oxySat"; break;
        case "Respirations": targetProp = "respirations"; break;
        case "Temperature": targetProp = "temp"; break;
        default: targetProp = "heartRate"
      }

      // Get specific property from data based on user's selection
      let data = filteredVitals.map((vital) => vital[targetProp as keyof Vital] as number)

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
          data: data,
          type: 'line',
        }]
      };
    }
  }

}
