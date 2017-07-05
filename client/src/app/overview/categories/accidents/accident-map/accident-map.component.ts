import { Component, OnInit, OnDestroy } from "@angular/core";
import { Subscription } from "rxjs/Subscription";

import { MapContentService } from "../../../shared/map-content.service";
import { AvailableMapList } from "../../../common/enum/available-map-list";

@Component({
  selector: "overview-accident-map",
  templateUrl: "accident-map.component.html",
})
export class AccidentMapComponent implements OnInit {
  constructor(private mapcontentservice: MapContentService) { }

  public ngOnInit() {
    this.setMapContent(AvailableMapList.ACCIDENT_MAP);
  }

  public setMapContent(selectedMap: AvailableMapList): void {
    this.mapcontentservice.setSelectedMap(selectedMap);
  }
}
