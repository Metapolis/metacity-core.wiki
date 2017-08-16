import { TestBed } from "@angular/core/testing";

import { MapPosition } from "./map-position";
import { Coordinate } from "./coordinate";

describe("test Map Position", () => {
  it("return concatenate position when requested to have an url", () => {
    const mapPosition = new MapPosition(new Coordinate(1, 2), new Coordinate(3, 4));
    expect(mapPosition.toSerializedString()).toBe("[[1|2]|[3|4]]");

  });
});
