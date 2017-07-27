import { TestBed, inject } from "@angular/core/testing";
import { Injectable } from "@angular/core";

import { ConfigurationService } from "./configuration.service";
import { MapConf } from "../../config/map.conf";
import { ChartConf } from "../../config/chart.conf";

describe("Set the configuration service", () => {
  const subject: ConfigurationService = new ConfigurationService();
  const mapTarget: MapConf = new MapConf();
  const chartTarget: ChartConf = new ChartConf();

  it("Request elastic limit get elaslitc limit for map", () => {
    expect(subject.mapConf.ELASTIC_LIMIT).toBe(mapTarget.ELASTIC_LIMIT);
  });
  it("Request elastic limit get elastic limit for chart", () => {
    expect(subject.chartConf.ELASTIC_LIMIT).toBe(chartTarget.ELASTIC_LIMIT);
  });
});
