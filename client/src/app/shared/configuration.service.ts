import { Injectable } from "@angular/core";

import { MapConf } from "../../config/map.conf";

/**
 * Contains method to get configuration map
 */
@Injectable()
export class ConfigurationService {

  /**
   * Configuration map
   */
  public mapConf: MapConf;

  /**
   * Default constructor
   */
  constructor() {
    this.mapConf = new MapConf();
  }

}
