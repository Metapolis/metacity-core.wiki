import { TestBed, fakeAsync, tick } from "@angular/core/testing";
import * as TypeMoq from "typemoq";

import { TweetsContentManager } from "./tweets-content-manager";
import { TweetsContentList } from "../../../common/enum/tweets-content-list";
import { TweetsPerDayBar } from "../../../charts/content/tweets/tweets-per-day-bar/tweets-per-day-bar";
import { FeelingsPerDayDotCloud } from "../../../charts/content/tweets/feelings-per-day-dot-cloud/feelings-per-day-dot-cloud";
import { NoObjectAvailableError } from "../../../../common/errors/No-Object-Available-Error";
import { HttpRequestService } from "../../../../shared/http-request.service";
import { ConfigurationService } from "../../../../shared/configuration.service";
// import { TweetsContentInterface } from "../../../charts/content/tweets/tweets-content-interface";

describe("Chart Content manager", () => {
  let chartManager: TweetsContentManager;
  const httpRequestServiceMock: TypeMoq.IMock<HttpRequestService> = TypeMoq.Mock.ofType<HttpRequestService>();
  const configurationServiceMock: TypeMoq.IMock<ConfigurationService> = TypeMoq.Mock.ofType<ConfigurationService>();

  beforeEach(() => {
  });
  chartManager = new TweetsContentManager(httpRequestServiceMock.object, configurationServiceMock.object);

  it("Select tweet chart request one chart get instance of chart interface", fakeAsync(() => {
    let result: TweetsPerDayBar;

    chartManager.startChart(TweetsContentList.TWEETS_PER_DAY_BAR);
    chartManager.getChart(TweetsContentList.TWEETS_PER_DAY_BAR).then((answer: TweetsPerDayBar) => { result = answer; });

    tick();
    expect(result instanceof TweetsPerDayBar).toBe(true);
  }));

  it("Select two tweet chart request one chart get 2 instances of chart interface", fakeAsync(() => {
    let result1: TweetsPerDayBar;
    let result2: FeelingsPerDayDotCloud;

    chartManager.startChart(TweetsContentList.TWEETS_PER_DAY_BAR);
    chartManager.startChart(TweetsContentList.FEELINGS_PER_DAY_DOT_CLOUD);
    chartManager.getChart(TweetsContentList.TWEETS_PER_DAY_BAR)
      .then((answer: TweetsPerDayBar) => { result1 = answer; });
    chartManager.getChart(TweetsContentList.FEELINGS_PER_DAY_DOT_CLOUD)
      .then((answer: FeelingsPerDayDotCloud) => { result2 = answer; });

    tick();
    expect(result1 instanceof TweetsPerDayBar).toBe(true);
    expect(result2 instanceof FeelingsPerDayDotCloud).toBe(true);
  }));

  it("Select non existing tweet startChart return false", fakeAsync(() => {
    expect(chartManager.startChart(TweetsContentList.EMPTY_FOR_TESTING_PURPOSE))
      .toBe(false);
  }));

  it("Select existing tweet startChart return true", () => {
    expect(chartManager.startChart(TweetsContentList.TWEETS_PER_DAY_BAR))
      .toBe(true);
  });

  it("Request a graph which has not been started raise No Object available error", fakeAsync(() => {
    let error: NoObjectAvailableError;
    chartManager.startChart(TweetsContentList.EMPTY_FOR_TESTING_PURPOSE);
    chartManager.getChart(TweetsContentList.EMPTY_FOR_TESTING_PURPOSE)
      .catch((e: NoObjectAvailableError) => { error = e; });
    tick();
    expect(() => { throw (error); })
      .toThrow(new NoObjectAvailableError());
  }));
});
