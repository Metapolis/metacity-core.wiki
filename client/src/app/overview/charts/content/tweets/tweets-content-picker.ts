import { TweetsContentList } from "./tweets-content-list";
import { TweetsPerDayBar } from "./tweets-per-day-bar/tweets-per-day-bar";

export class TweetsContentPicker {

    public getChartContent(target: TweetsContentList): any {
      return new TweetsPerDayBar();
    }
}
