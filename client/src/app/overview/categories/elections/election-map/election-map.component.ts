import { Component, OnInit } from "@angular/core";

import { MapContentService } from "../../../shared/map-content.service";

/** Election Widget View / Map display */
@Component({
  selector: "overview-election-map",
  templateUrl: "election-map.component.html",
})
export class ElectionMapComponent implements OnInit {
  /**
   * Constructor with parameters
   * @param mapcontentservice set selected map available in map view
   */
  constructor(private mapcontentservice: MapContentService) {}

  /** OnInit event */
  public ngOnInit() {
    this.setMapContent("election-map");
  }

  /**
   * update selected map in mapcontentservice
   * @param selectedMap map to display
   */
  public setMapContent(selectedMap: string): void {
    this.mapcontentservice.setSelectedMap(selectedMap);
  }
}
