import { TestBed } from "@angular/core/testing";

import { TimePeriod } from "./time-period";

describe("Test time-period", () => {

  it("init timePeriod with two dates and get the duration with .getDuration", () => {
    const first: Date = new Date("2017-07-30T20:00:00Z");
    const last: Date = new Date("2017-07-31T20:00:00Z");
    const timePeriod = new TimePeriod(first, last);
    const expected: number = last.getTime() - first.getTime();
    expect(timePeriod.getDuration()).toBe(expected);
  });
});
