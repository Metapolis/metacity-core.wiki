import { TweetsContentList } from "./tweets-content-list";
import { TweetsPerDayBar } from "./tweets-per-day-bar/tweets-per-day-bar";
import { TweetsContentInterface } from "./tweets-content-interface";

export class TweetsContentFactory {

  public getChartContent(target: TweetsContentList): TweetsContentInterface {
    switch (target) {
      case TweetsContentList.TWEETS_PER_DAY_BAR:
        return new TweetsPerDayBar();

      default:
        return;
    }
  }
}
