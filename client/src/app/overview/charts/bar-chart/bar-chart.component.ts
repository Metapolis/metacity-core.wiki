import { Component, Input, OnInit } from "@angular/core";

import { TweetsContentList } from "../../common/enum/tweets-content-list";
import { ChartContentService } from "../../shared/chart-content.service";

@Component({
  selector: "overview-bar-chart",
  templateUrl: "./bar-chart.component.html",
  styleUrls: ["./bar-chart.component.scss"]
})
export class BarChartComponent implements OnInit {
  @Input("targetedChart") public targetedChart: TweetsContentList;

  constructor(private chartContentService: ChartContentService) { }

  public ngOnInit() {
    this.chartContentService.getCurrentManager().startChart(this.targetedChart);
    this.chartContentService.getCurrentManager().getChart(this.targetedChart);
  }

}
