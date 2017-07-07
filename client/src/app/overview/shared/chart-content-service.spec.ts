import { TestBed, fakeAsync, tick } from "@angular/core/testing";

import { ChartContentService } from "./chart-content.service";
import { AvailableChartList } from "../common/enum/available-chart-list";
import { TweetsContentList } from "../common/enum/tweets-content-list";
// import { TweetsContentInterface } from "../charts/content/tweets/tweets-content-interface";
import { TweetsPerDayBar } from "../charts/content/tweets/tweets-per-day-bar/tweets-per-day-bar";
import { FeelingsPerDayDotCloud } from "../charts/content/tweets/feelings-per-day-dot-cloud/feelings-per-day-dot-cloud";
import { NoObjectAvailableError } from "../../common/errors/No-Object-Available-Error";

describe("Chart Content service", () => {
  let chartService: ChartContentService;

  beforeEach(() => {
    chartService = new ChartContentService();
  });

  it("Select tweet chart request one chart get instance of chart interface", fakeAsync(() => {
    let result: TweetsPerDayBar;

    chartService.setSelectedChart(AvailableChartList.TWEETS_DASHBOARD);
    chartService.startChart(TweetsContentList.TWEETS_PER_DAY_BAR);
    chartService.getChart(TweetsContentList.TWEETS_PER_DAY_BAR).then((answer: TweetsPerDayBar) => { result = answer; });

    tick();
    expect(result instanceof TweetsPerDayBar).toBe(true);
  }));

  it("Select two tweet chart request one chart get 2 instances of chart interface", fakeAsync(() => {
    let result1: TweetsPerDayBar;
    let result2: FeelingsPerDayDotCloud;

    chartService.setSelectedChart(AvailableChartList.TWEETS_DASHBOARD);
    chartService.startChart(TweetsContentList.TWEETS_PER_DAY_BAR);
    chartService.startChart(TweetsContentList.FEELINGS_PER_DAY_DOT_CLOUD);
    chartService.getChart(TweetsContentList.TWEETS_PER_DAY_BAR)
      .then((answer: TweetsPerDayBar) => { result1 = answer; });
    chartService.getChart(TweetsContentList.FEELINGS_PER_DAY_DOT_CLOUD)
      .then((answer: TweetsPerDayBar) => { result2 = answer; });

    tick();
    expect(result1 instanceof TweetsPerDayBar).toBe(true);
    expect(result2 instanceof FeelingsPerDayDotCloud).toBe(true);
  }));

  it("Select non existing tweet startChart return false", fakeAsync(() => {
    chartService.setSelectedChart(AvailableChartList.TWEETS_DASHBOARD);
    expect(chartService.startChart(TweetsContentList.EMPTY_FOR_TESTING_PURPOSE))
      .toBe(false);
  }));

  it("Select existing tweet startChart return true", () => {
    chartService.setSelectedChart(AvailableChartList.TWEETS_DASHBOARD);
    expect(chartService.startChart(TweetsContentList.TWEETS_PER_DAY_BAR))
      .toBe(true);
  });

  it("Request a graph which has not been started raise No Object available error", fakeAsync(() => {
    let error: NoObjectAvailableError;
    chartService.setSelectedChart(AvailableChartList.TWEETS_DASHBOARD);
    chartService.startChart(TweetsContentList.EMPTY_FOR_TESTING_PURPOSE);
    chartService.getChart(TweetsContentList.EMPTY_FOR_TESTING_PURPOSE)
      .catch((e: NoObjectAvailableError) => { error = e; });
    tick();
    expect(() => { throw (error); })
      .toThrow(new NoObjectAvailableError());
  }));
});
