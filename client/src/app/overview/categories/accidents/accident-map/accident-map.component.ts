import { Component, OnInit, OnDestroy } from "@angular/core";
import { Subscription } from "rxjs/Subscription";

import { MapContentService } from "../../../shared/map-content.service";

/** Accident Widget View / Map display */
@Component({
  selector: "overview-accident-map",
  templateUrl: "accident-map.component.html",
})
export class AccidentMapComponent implements OnInit {
  /**
   * Constructor with parameters
   * @param mapcontentservice set selected map available in map view
   */
  constructor(private mapcontentservice: MapContentService) { }

  /** OnInit event */
  public ngOnInit() {
    this.setMapContent("accident-map");
  }

  /**
   * update selected map in mapcontentservice
   * @param selectedMap map to display
   */
  public setMapContent(selectedMap: string): void {
    this.mapcontentservice.setSelectedMap(selectedMap);
  }
}
