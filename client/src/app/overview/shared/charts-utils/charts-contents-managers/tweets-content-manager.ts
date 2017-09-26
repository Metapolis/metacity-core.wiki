import { ChartsManagersInterface } from "../charts-manager-interface";
import { TweetsContentList } from "../../../common/enum/tweets-content-list";
import { TweetsContentFactory } from "../../../charts/content/tweets/tweets-content-factory";
import { NoObjectAvailableError } from "../../../../common/errors/No-Object-Available-Error";
import { ChartsContentInterface } from "../../../charts/content/charts-content-interface";
import { TweetsDataGetter } from "../charts-data-getter/tweets-data-getter";
import { HttpRequestService } from "../../../../shared/http-request.service";
import { ConfigurationService } from "../../../../shared/configuration.service";

export class TweetsContentManager implements ChartsManagersInterface {
  private tweetCharts: { [key: number]: ChartsContentInterface } = {};
  private dataGetter: TweetsDataGetter;
  private tweetFactory: TweetsContentFactory;

  constructor(public httpRequestService: HttpRequestService, public configurationService: ConfigurationService) {
    this.dataGetter = new TweetsDataGetter(this.httpRequestService, this.configurationService);
    this.tweetFactory = new TweetsContentFactory(this.dataGetter);
  }

  public startChart<TweetsContentList>(choosenChart: TweetsContentList): boolean {
    try {
      this.tweetCharts[Number(choosenChart)] = this.tweetFactory.getChartContent(Number(choosenChart));
    } catch (NoObjectAvailableError) {
      return false;
    }
    return true;
  }

  public getChart(choosenChart: TweetsContentList): Promise<ChartsContentInterface> {
    if (choosenChart in this.tweetCharts) {
      return Promise.resolve(this.tweetCharts[choosenChart]);
    } else {
      return Promise.reject(new NoObjectAvailableError());
    }
  }

}
