import { Injectable } from "@angular/core";

import { MapConf } from "../../config/map.conf";
import { DataServerConf } from "../../config/data-server.conf";

@Injectable()
export class ConfigurationService {
  public mapConf: MapConf;
  public dataServerConf: DataServerConf;

  constructor() {
    this.mapConf = new MapConf();
    this.dataServerConf = new DataServerConf();
  }

}
