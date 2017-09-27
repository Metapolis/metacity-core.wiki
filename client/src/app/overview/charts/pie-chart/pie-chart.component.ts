import { Component, OnInit } from "@angular/core";
import "d3pie";

import { ChartContentService } from "../../shared/chart-content.service";

/** Draw pie charts */
@Component({
  selector: "app-pie-chart",
  templateUrl: "./pie-chart.component.html",
  styleUrls: ["./pie-chart.component.scss"],
})
export class PieChartComponent implements OnInit {

  /** Parameters of the piechart as Json available at http://d3pie.org/#generator */
  private chartContent: d3pie.ID3PieOptions;

  /**
   * Default Constructor
   * @param chartcontentservice service to select the pie chart data
   */
  constructor(private chartcontentservice: ChartContentService) {
  }

  /** onInit event */
  public ngOnInit() {
    this.draw();
  }

  /**
   * getPieChartContent select pie chart data to be displayed
   * @returns {Promise<void>}
   */
  private async getPieChartContent(): Promise<void> {
    const answer = await this.chartcontentservice.getPieChartContent("accidents-luminosity-pie-chart");
    this.chartContent = answer;
  }

  /** draw the pie chart */
  public async draw() {
    await this.getPieChartContent();
    const chart = new d3pie("pieChart", this.chartContent);
  }
}
