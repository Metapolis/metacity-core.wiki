import { TestBed } from "@angular/core/testing";
import { TweetsContentPicker } from "./tweets-content-picker";
import { TweetsContentList } from "./tweets-content-list";
import { TweetsPerDayBar } from "./tweets-per-day-bar/tweets-per-day-bar";

describe("Tweets Content picker", () => {
  let picker: TweetsContentPicker;

  beforeEach(() => {
    picker = new TweetsContentPicker();
  });
  it("Request chart content tweets per day bar get an objec back", () => {
    expect(typeof(picker.getChartContent(TweetsContentList.TWEETS_PER_DAY_BAR))).toBe(typeof(new TweetsPerDayBar()));
  });
});
