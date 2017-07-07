import { ChartsManagersInterface } from "../charts-manager-interface";
import { TweetsContentList } from "../../../common/enum/tweets-content-list";
import { TweetsContentFactory } from "../../../charts/content/tweets/tweets-content-factory";
import { NoObjectAvailableError } from "../../../../common/errors/No-Object-Available-Error";
import { ChartsContentInterface } from "../../../charts/content/charts-content-interface";

export class TweetsContentManager implements ChartsManagersInterface {
  private tweetCharts: { [key: number]: ChartsContentInterface } = {};
  private tweetFactory: TweetsContentFactory = new TweetsContentFactory();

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
