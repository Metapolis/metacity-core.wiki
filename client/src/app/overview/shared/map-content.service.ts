import { Injectable } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import { AccidentMapContent } from "../map/contents/accidents/accident-map-content";
import { ElectionMapContent } from "../map/contents/election-map-content";
import { AccidentMapControl } from "./map-control/accident-map-control";
import { ElectionMapControl } from "./map-control/election-map-control";
import { MapContentInterface } from "../map/contents/map-content-interface";
import { HttpRequestService } from "../../shared/http-request.service";
import { ConfigurationService } from "../../shared/configuration.service";

/** MapContentService set selected map available in map view */
@Injectable()
export class MapContentService {
  /** name of the selected map content */
  public selectedMap: string;
  /** map of accidents */
  public accidentMap: AccidentMapContent;
  /** controls and filters on accident map */
  public accidentMapControl: AccidentMapControl;
  /** map of presidential elections */
  public electionMap: ElectionMapContent;
  /** controls and filters on presidential election map */
  public electionMapControl: ElectionMapControl;

/**
 * Constructor with parameters
 * @param httpRequestService make http request to the API server
 * @param translate translation service
 * @param conf global application configuration
 */
  constructor(private httpRequestService: HttpRequestService, private translate: TranslateService, private conf: ConfigurationService) { }

 /**
  * getMapContent return selected map
  * @return {Promise<MapContentInterface>}
  */
  public getMapContent(): Promise<MapContentInterface> {
    if (this.selectedMap === "accident-map") {
      if (!this.accidentMap) {
        this.accidentMap = new AccidentMapContent(this.httpRequestService, this.translate, this.conf);
      }
      if (!this.accidentMapControl) {
        this.accidentMapControl = new AccidentMapControl(this.accidentMap);
      }
      return Promise.resolve(this.accidentMap);
    }
    if (this.selectedMap === "election-map") {
      this.electionMap = new ElectionMapContent();
      this.electionMapControl = new ElectionMapControl(this.electionMap);
      return Promise.resolve(this.electionMap);
    }
  }

  /**
   * setSelectedMap set selectedMap
   * @param selectedMap name of the selected map content
   */
  public setSelectedMap(selectedMap: string): void {
    this.selectedMap = selectedMap;
  }
}
