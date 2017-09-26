import { TweetsContentList } from "../../../common/enum/tweets-content-list";
import { TweetsPerDayBar } from "./tweets-per-day-bar/tweets-per-day-bar";
import { ChartsContentInterface } from "../charts-content-interface";
import { FeelingsPerDayDotCloud } from "./feelings-per-day-dot-cloud/feelings-per-day-dot-cloud";
import { NoObjectAvailableError } from "../../../../common/errors/No-Object-Available-Error";
import { TweetsDataGetter } from "../../../shared/charts-utils/charts-data-getter/tweets-data-getter";

export class TweetsContentFactory {
  private dataGetter: TweetsDataGetter;

  constructor(dataGetter: TweetsDataGetter) {
    this.dataGetter = dataGetter;
  }

  public getChartContent(target: TweetsContentList): ChartsContentInterface {
    switch (target) {
      case TweetsContentList.TWEETS_PER_DAY_BAR:
        return new TweetsPerDayBar(this.dataGetter);
      case TweetsContentList.FEELINGS_PER_DAY_DOT_CLOUD:
        return new FeelingsPerDayDotCloud(this.dataGetter);

      default:
        throw new NoObjectAvailableError();
    }
  }
}
