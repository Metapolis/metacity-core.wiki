import { Component, OnInit } from "@angular/core";

import { AvailableMapList } from "../../../common/enum/available-map-list";
import { MapContentService } from "../../../shared/map-content.service";

@Component({
  selector: "overview-election-map",
  templateUrl: "election-map.component.html",
})
export class ElectionMapComponent implements OnInit {
  constructor(private mapcontentservice: MapContentService) {}

  public ngOnInit() {
    this.setMapContent(AvailableMapList.ELECTION_MAP);
  }

  public setMapContent(selectedMap: AvailableMapList): void {
    this.mapcontentservice.setSelectedMap(selectedMap);
  }
}
