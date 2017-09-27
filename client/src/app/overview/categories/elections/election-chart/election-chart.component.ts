import { Component, OnInit } from "@angular/core";

import { ChartContentService } from "../../../shared/chart-content.service";

/** Election Widget View / Chart display */
@Component({
  selector: "overview-election-chart",
  templateUrl: "election-chart.component.html",
})
export class ElectionChartComponent implements OnInit {
  /**
   * Constructor with parameters
   * @param chartContentService set selected chart available in chart view
   */
  constructor(private chartContentService: ChartContentService) {}

  /** OnInit event */
  public ngOnInit() {
    this.setChartContent("elections-pie-chart");
  }

  /**
   * update selected chart in chartContentService
   * @param selectedChart chart to display
   */
  public setChartContent(selectedChart: string): void {
    this.chartContentService.setSelectedChart(selectedChart);
  }
}
