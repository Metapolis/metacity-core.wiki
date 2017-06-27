import { TestBed, inject } from "@angular/core/testing";
import { Injectable } from "@angular/core";

import { ConfigurationService } from "./configuration.service";
import { MapConf } from "../../config/map.conf";

describe("Set the configuration service", () => {
  const subject: ConfigurationService = new ConfigurationService();
  const target: MapConf = new MapConf();
  it("Request elastic limit get elaslitc limit", () => {
    expect(subject.mapConf.ELASTIC_LIMIT).toBe(target.ELASTIC_LIMIT);
  });
});
