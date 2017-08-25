import { TestBed } from "@angular/core/testing";

import { TimePeriod } from "./time-period";

describe("Test time-period", () => {
  let first: Date;
  let last: Date;
  beforeEach(() => {
    first = new Date("2017-07-30T20:00:00Z");
    last = new Date("2017-07-31T20:00:00Z");
  }
  );
  it("init timePeriod with two dates and get the duration with .getDuration", () => {
    const timePeriod = new TimePeriod(first, last);
    const expected: number = last.getTime() - first.getTime();
    expect(timePeriod.getDuration()).toBe(expected);
  });

  it(".getDuration give an absolute value even with dates swaped", () => {
    const timePeriod = new TimePeriod(last, first);
    const expected: number = last.getTime() - first.getTime();
    expect(timePeriod.getDuration()).toBe(expected);
  });

  it(".toUrlString give the date as described in metacity API with a | between", () => {
    const timePeriod = new TimePeriod(first, last);
    const expected: string = first.toISOString() + "|" + last.toISOString();
    const timePeriodInverted = new TimePeriod(last, first);
    expect(timePeriod.toUrlString()).toBe(expected);
    expect(timePeriodInverted.toUrlString()).toBe(expected);
  });
  it(".splitPeriod return 2 new period of half time ", () => {
    const i = 0;
    const timePeriod = new TimePeriod(first, last);
    const middle: Date = new Date("2017-07-31T08:00:00Z");
    const firstToMiddle: TimePeriod = new TimePeriod(first, middle);
    const middleToLast: TimePeriod = new TimePeriod(middle, last);
    const expected: TimePeriod[] = [firstToMiddle, middleToLast];
    timePeriod.splitPeriod().forEach((item, index) => {
      expect(item.toUrlString()).toBe(expected[index].toUrlString());
    });

  });
});
