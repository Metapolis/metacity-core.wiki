import { Injectable } from "@angular/core";
import "d3pie";

import { AvailableManagerList } from "../common/enum/available-manager-list";
import { ChartsContentInterface } from "../charts/content/charts-content-interface";
import { ChartsManagersInterface } from "./charts-utils/charts-manager-interface";
import { NoObjectAvailableError } from "../../common/errors/No-Object-Available-Error";
import { TweetsContentManager } from "./charts-utils/charts-contents-managers/tweets-content-manager";
import { HttpRequestService } from "../../shared/http-request.service";
import { ConfigurationService } from "../../shared/configuration.service";

import { ACCIDENTLUMINOSITYGRAPHCONTENT } from "./mock-chart-content/accidents/mock-pie-chart-road-accident-luminosity";
import { ACCIDENTMETEOGRAPHCONTENT } from "./mock-chart-content/accidents/mock-pie-chart-road-accident-meteo";
import { ELECTION1STTOUR2012GRAPHCONTENT } from "./mock-chart-content/elections/mock-pie-chart-elections-1st-tour-2012";
import { ELECTION1STOUR2017GRAPHCONTENT } from "./mock-chart-content/elections/mock-pie-chart-elections-1st-tour-2017";
import { ELECTION2NDTOUR2012GRAPHCONTENT } from "./mock-chart-content/elections/mock-pie-chart-elections-2nd-tour-2012";
import { ELECTION2NDTOUR2017GRAPHCONTENT } from "./mock-chart-content/elections/mock-pie-chart-elections-2nd-tour-2017";

@Injectable()
export class ChartContentService {
  private selectedManager: AvailableManagerList;
  private managers: {[key: number]: ChartsManagersInterface} = {};

  constructor(private httpRequestService: HttpRequestService, private configurationService: ConfigurationService ) { }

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

  public setSelectedManager(selectedChart: AvailableManagerList): void {
    this.selectedManager = selectedChart;
    this.managers[selectedChart] = new TweetsContentManager(this.httpRequestService, this.configurationService);
  }

  public getCurrentManager(): ChartsManagersInterface {
    return this.managers[this.selectedManager];
  }

}
