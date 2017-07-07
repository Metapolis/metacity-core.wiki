import { TestBed, fakeAsync, tick } from "@angular/core/testing";

import { ChartContentService } from "./chart-content.service";
import { AvailableChartList } from "../common/enum/available-chart-list";
import { TweetsContentList } from "../common/enum/tweets-content-list";
// import { TweetsContentInterface } from "../charts/content/tweets/tweets-content-interface";
import { TweetsPerDayBar } from "../charts/content/tweets/tweets-per-day-bar/tweets-per-day-bar";
import { FeelingsPerDayDotCloud } from "../charts/content/tweets/feelings-per-day-dot-cloud/feelings-per-day-dot-cloud";
import { NoObjectAvailableError } from "../../common/errors/No-Object-Available-Error";
import { TweetsContentManager } from "./charts-utils/charts-contents-managers/tweets-content-manager";
import { ChartsManagersInterface } from "./charts-utils/charts-manager-interface";

describe("Chart Content service", () => {
  let chartService: ChartContentService;

  beforeEach(() => {
    chartService = new ChartContentService();
  });

  it("Request the manager object for twee, get it back", () => {
    let result: ChartsManagersInterface;

    chartService.setSelectedChart(AvailableChartList.TWEETS_DASHBOARD);
    result = chartService.getCurrentManager();

    expect(result instanceof TweetsContentManager).toBe(true);
  });
});
