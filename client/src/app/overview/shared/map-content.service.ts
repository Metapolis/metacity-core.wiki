import { Injectable } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import { AccidentMapContent } from "../map/contents/accidents/accident-map-content";
import { ElectionMapContent } from "../map/contents/election-map-content";
import { AccidentMapControl } from "./map-control/accident-map-control";
import { ElectionMapControl } from "./map-control/election-map-control";
import { MapContentInterface } from "../map/contents/map-content-interface";
import { HttpRequestService } from "../../shared/http-request.service";
import { ConfigurationService } from "../../shared/configuration.service";

@Injectable()
export class MapContentService {
  public selectedMap: string;
  public accidentMap: AccidentMapContent;
  public accidentMapControl: AccidentMapControl;
  public electionMap: ElectionMapContent;
  public electionMapControl: ElectionMapControl;
  public electionColorsCandidates: {
    [candidate: string]: string
  } = {};

  constructor(private httpRequestService: HttpRequestService, private translate: TranslateService, private conf: ConfigurationService) { }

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

  public setSelectedMap(selectedMap: string): void {
    this.selectedMap = selectedMap;
  }
}
