import { TestBed } from "@angular/core/testing";
import * as TypeMoq from "typemoq";

import { TweetsContentFactory } from "./tweets-content-factory";
import { TweetsContentList } from "../../../common/enum/tweets-content-list";
import { TweetsPerDayBar } from "./tweets-per-day-bar/tweets-per-day-bar";
import { FeelingsPerDayDotCloud } from "./feelings-per-day-dot-cloud/feelings-per-day-dot-cloud";
import { NoObjectAvailableError } from "../../../../common/errors/No-Object-Available-Error";
import { TweetsDataGetter } from "../../../shared/charts-utils/charts-data-getter/tweets-data-getter";

describe("Tweets Content picker", () => {
  let picker: TweetsContentFactory;
  const tweetsDataGetterMoq: TypeMoq.IMock<TweetsDataGetter> = TypeMoq.Mock.ofType<TweetsDataGetter>();

  beforeEach(() => {
    picker = new TweetsContentFactory(tweetsDataGetterMoq.object);
  });
  it("Request chart content tweets per day bar get an objec back", () => {
    expect(picker.getChartContent(TweetsContentList.TWEETS_PER_DAY_BAR) instanceof TweetsPerDayBar).toBe(true);
  });
  it("Request chart content feeling per day dot cloud get an object back", () => {
    expect(picker.getChartContent(TweetsContentList.FEELINGS_PER_DAY_DOT_CLOUD) instanceof FeelingsPerDayDotCloud).toBe(true);
  });
  it("Send empty enum get error back", () => {
    expect(() => {picker.getChartContent(TweetsContentList.EMPTY_FOR_TESTING_PURPOSE); }).toThrow(new NoObjectAvailableError());
  });

});
