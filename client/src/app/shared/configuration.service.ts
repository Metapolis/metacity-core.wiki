import { Injectable } from "@angular/core";

import { MapConf } from "../../config/map.conf";
import { DataServerConf } from "../../config/data-server.conf";
import { ChartConf } from "../../config/chart.conf";

/**
 * Contains method to get configuration map
 */
@Injectable()
export class ConfigurationService {

  /**
   * Server configuration  
   */
  public dataServerConf: DataServerConf;

  /**
   * Configuration map
   */
  public mapConf: MapConf;
  public chartConf: ChartConf;

  /**
   * Default constructor
   */
  constructor() {
    this.dataServerConf = new DataServerConf();
    this.mapConf = new MapConf();
    this.chartConf = new ChartConf();
  }
}
