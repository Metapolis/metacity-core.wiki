import { Injectable } from "@angular/core";

import { MapConf } from "../../config/map.conf";
import { DataServerConf } from "../../config/data-server.conf";
import { ChartConf } from "../../config/chart.conf";

@Injectable()
export class ConfigurationService {
  public dataServerConf: DataServerConf;
  public mapConf: MapConf;
  public chartConf: ChartConf;

  constructor() {
    this.dataServerConf = new DataServerConf();
    this.mapConf = new MapConf();
    this.chartConf = new ChartConf();
  }

}
