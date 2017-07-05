import { TweetsContentList } from "./tweets-content-list";
import { TweetsPerDayBar } from "./tweets-per-day-bar/tweets-per-day-bar";
import { TweetsContentInterface } from "./tweets-content-interface";
import { FeelingsPerDayDotCloud } from "./feelings-per-day-dot-cloud/feelings-per-day-dot-cloud";

export class TweetsContentFactory {

  public getChartContent(target: TweetsContentList): TweetsContentInterface {
    switch (target) {
      case TweetsContentList.TWEETS_PER_DAY_BAR:
        return new TweetsPerDayBar();
      case TweetsContentList.FEELINGS_PER_DAY_DOT_CLOUD:
        return new FeelingsPerDayDotCloud();

      default:
        return;
    }
  }
}
