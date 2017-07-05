import { TestBed, fakeAsync, tick } from "@angular/core/testing";

import { ChartContentService } from "./chart-content.service";
import { AvailableChartList } from "../common/enum/available-chart-list";
import { TweetsContentList } from "../common/enum/tweets-content-list";
// import { TweetsContentInterface } from "../charts/content/tweets/tweets-content-interface";
import { TweetsPerDayBar } from "../charts/content/tweets/tweets-per-day-bar/tweets-per-day-bar";

describe("Chart Content service", () => {
  let chartService: ChartContentService;

  beforeEach(() => {
    chartService = new ChartContentService();
  });

  it("Select tweet chart request one chart get instance of chart interface", fakeAsync(() => {
    chartService.setSelectedChart(AvailableChartList.TWEETS_DASHBOARD);
    chartService.startChart(TweetsContentList.TWEETS_PER_DAY_BAR);
    let result: TweetsPerDayBar;
    chartService.getChart(TweetsContentList.TWEETS_PER_DAY_BAR).then((answer: TweetsPerDayBar) => {result = answer; });

    tick();
    expect(result instanceof TweetsPerDayBar).toBe(true);
  }));
});
