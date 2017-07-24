import { Injectable } from "@angular/core";

import { MapConf } from "../../config/map.conf";

@Injectable()
export class ConfigurationService {
  public mapConf: MapConf;

  constructor() {
    this.mapConf = new MapConf();
  }

}
