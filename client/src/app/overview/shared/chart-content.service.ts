import { Injectable } from "@angular/core";
import "d3pie";

import { AvailableChartList } from "../common/enum/available-chart-list";
import { TweetsContentList } from "../common/enum/tweets-content-list";
import { TweetsContentInterface } from "../charts/content/tweets/tweets-content-interface";
import { TweetsContentFactory } from "../charts/content/tweets/tweets-content-factory";
import { NoObjectAvailableError } from "../../common/errors/No-Object-Available-Error";

import { ACCIDENTLUMINOSITYGRAPHCONTENT } from "./mock-chart-content/accidents/mock-pie-chart-road-accident-luminosity";
import { ACCIDENTMETEOGRAPHCONTENT } from "./mock-chart-content/accidents/mock-pie-chart-road-accident-meteo";
import { ELECTION1STTOUR2012GRAPHCONTENT } from "./mock-chart-content/elections/mock-pie-chart-elections-1st-tour-2012";
import { ELECTION1STOUR2017GRAPHCONTENT } from "./mock-chart-content/elections/mock-pie-chart-elections-1st-tour-2017";
import { ELECTION2NDTOUR2012GRAPHCONTENT } from "./mock-chart-content/elections/mock-pie-chart-elections-2nd-tour-2012";
import { ELECTION2NDTOUR2017GRAPHCONTENT } from "./mock-chart-content/elections/mock-pie-chart-elections-2nd-tour-2017";

@Injectable()
export class ChartContentService {
  private selectedChart: AvailableChartList;
  private tweetCharts: { [key: number]: TweetsContentInterface } = {};
  private tweetFactory: TweetsContentFactory = new TweetsContentFactory();

  public getPieChartContent(selectedPieChart: string): Promise<d3pie.ID3PieOptions> {
    if (selectedPieChart === "accidents-luminosity-pie-chart") {
      return Promise.resolve(ACCIDENTLUMINOSITYGRAPHCONTENT);
    }
    if (selectedPieChart === "accidents-meteo-pie-chart") {
      return Promise.resolve(ACCIDENTMETEOGRAPHCONTENT);
    }
    if (selectedPieChart === "elections-1st-2012-pie-chart") {
      return Promise.resolve(ELECTION1STTOUR2012GRAPHCONTENT);
    }
    if (selectedPieChart === "elections-1st-2017-pie-chart") {
      return Promise.resolve(ELECTION1STOUR2017GRAPHCONTENT);
    }
    if (selectedPieChart === "elections-2nd-2012-pie-chart") {
      return Promise.resolve(ELECTION2NDTOUR2012GRAPHCONTENT);
    }
    if (selectedPieChart === "elections-2st-2017-pie-chart") {
      return Promise.resolve(ELECTION2NDTOUR2017GRAPHCONTENT);
    }
  }
  public setSelectedChart(selectedChart: AvailableChartList): void {
    this.selectedChart = selectedChart;
  }

  public startChart(choosenChart: TweetsContentList): boolean {
    try {
      this.tweetCharts[choosenChart] = this.tweetFactory.getChartContent(choosenChart);
    } catch (NoObjectAvailableError) {
      return false;
    }
    return true;
  }

  public getChart(choosenChart: TweetsContentList): Promise<TweetsContentInterface> {
    if (choosenChart in this.tweetCharts) {
      return Promise.resolve(this.tweetCharts[choosenChart]);
    } else {
      return Promise.reject(new NoObjectAvailableError());
      // return Promise.reject("miaou");
    }
  }
}
