import { TestBed, fakeAsync, tick } from "@angular/core/testing";
import * as TypeMoq from "typemoq";

import { ChartContentService } from "./chart-content.service";
import { AvailableManagerList } from "../common/enum/available-manager-list";
import { TweetsContentList } from "../common/enum/tweets-content-list";
import { ChartsContentInterface } from "../charts/content/charts-content-interface";
import { TweetsPerDayBar } from "../charts/content/tweets/tweets-per-day-bar/tweets-per-day-bar";
import { FeelingsPerDayDotCloud } from "../charts/content/tweets/feelings-per-day-dot-cloud/feelings-per-day-dot-cloud";
import { NoObjectAvailableError } from "../../common/errors/No-Object-Available-Error";
import { TweetsContentManager } from "./charts-utils/charts-contents-managers/tweets-content-manager";
import { ChartsManagersInterface } from "./charts-utils/charts-manager-interface";
import { HttpRequestService } from "../../shared/http-request.service";
import { ConfigurationService } from "../../shared/configuration.service";

describe("Chart Content service", () => {
  let chartService: ChartContentService;
  const httpRequestServiceMock: TypeMoq.IMock<HttpRequestService> = TypeMoq.Mock.ofType<HttpRequestService>();
  const configurationServiceMock: TypeMoq.IMock<ConfigurationService> = TypeMoq.Mock.ofType<ConfigurationService>();

  beforeEach(() => {
    chartService = new ChartContentService(httpRequestServiceMock.object, configurationServiceMock.object);
  });

  it("Request the manager object for tweet, get it back", () => {
    let result: ChartsManagersInterface;

    chartService.setSelectedManager(AvailableManagerList.TWEETS_DASHBOARD);
    result = chartService.getCurrentManager();

    expect(result instanceof TweetsContentManager).toBe(true);
  });

  it("Request a graph to manager object, get it back", fakeAsync(() => {
    let result: ChartsContentInterface;

    chartService.setSelectedManager(AvailableManagerList.TWEETS_DASHBOARD);
    chartService.getCurrentManager().startChart(TweetsContentList.TWEETS_PER_DAY_BAR);
    chartService.getCurrentManager().getChart(TweetsContentList.TWEETS_PER_DAY_BAR)
      .then((answer: ChartsContentInterface) => result = answer);
  }));
});
