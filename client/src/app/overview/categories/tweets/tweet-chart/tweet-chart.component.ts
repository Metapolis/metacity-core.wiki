import { Component, OnInit } from "@angular/core";

import { TweetsContentList } from "../../../common/enum/tweets-content-list";
import { ChartContentService } from "../../../shared/chart-content.service";
import { AvailableManagerList } from "../../../common/enum/available-manager-list";

@Component({
  selector: "overview-tweet-chart",
  templateUrl: "./tweet-chart.component.html"
})
export class TweetChartComponent implements OnInit {
  public myChart: TweetsContentList;

  constructor(private chartContentService: ChartContentService) { }

  public ngOnInit() {
    this.chartContentService.setSelectedManager(AvailableManagerList.TWEETS_DASHBOARD);
  }

  public getTargetedChart(): TweetsContentList {
    return TweetsContentList.TWEETS_PER_DAY_BAR;
  }

}
