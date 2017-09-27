import { Component, ViewEncapsulation } from "@angular/core";
import "leaflet.markercluster";

import { MapContentService } from "../shared/map-content.service";
import { MapContentInterface } from "./contents/map-content-interface";
import { LocationService } from "../../shared/location.service";

/** leaflet map */
@Component({
  selector: "app-map",
  templateUrl: "./map.component.html",
  styleUrls: ["./map.component.scss"],
  encapsulation: ViewEncapsulation.None // with this option we have the original css. it works so far but sould be improved
})
export class MapComponent {

  /** set selected map available in map view */
  private mapspecific: MapContentInterface;

  /** leaflet default option */
  private options = {
    layers: [
      L.tileLayer("http://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: `© <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors"`,
        noWrap: true
      })
    ],
    minZoom: 4,
    zoom: 13,
    maxZoom: 18,
    center: this.locationService.getCurrentLocation().gpsCoordinates.center
  };

  /**
   * Constructor with parameters
   * @param mapcontentservice set selected map available in map view
   * @param locationService location of current user
   */
  constructor(private mapcontentservice: MapContentService, private locationService: LocationService) {
    // TODO: we should think about having an observable to load map content much sooner
  }

  /**
   * fires when map loaded and ready
   * @param map leaflet map object
   */
  private async onMapReady(map: L.Map) {
    await this.getMapContent();
    this.mapspecific.onMapReady(map);
  }

  /**
   * get map content
   * @return {Promise<void>}
   */
  public async getMapContent(): Promise<void> {
    const response = await this.mapcontentservice.getMapContent();
    this.mapspecific = response;
  }

}
