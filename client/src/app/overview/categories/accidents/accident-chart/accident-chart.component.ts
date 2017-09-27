import { Component, OnInit } from "@angular/core";

import { ChartContentService } from "../../../shared/chart-content.service";

/** Accident Widget View / Chart display */
@Component({
  selector: "overview-accident-chart",
  templateUrl: "accident-chart.component.html",
})
export class AccidentChartComponent implements OnInit {
  /**
   * Constructor with parameters
   * @param chartContentService set selected chart available in chart view
   */
  constructor(private chartContentService: ChartContentService) {}

  /** OnInit event */
  public ngOnInit() {
    // this.setChartContent("accidents-luminosity-pie-chart");
    this.setChartContent("accidents-meteo-pie-chart");
  }

  /**
   * update selected chart in chartContentService
   * @param selectedChart chart to display
   */
  public setChartContent(selectedChart: string): void {
    this.chartContentService.setSelectedChart(selectedChart);
  }
}
