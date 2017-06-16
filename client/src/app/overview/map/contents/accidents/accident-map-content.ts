import * as d3 from "d3-request";
import * as fmt from "sprintf-js";
// import {Observable} from "rxjs/Observable";

import { HttpRequestService } from "../../../../shared/http-request.service";
import { MapContentInterface } from "../map-content-interface";
import { RequestForm } from "../../../../common/request-form";
import { AccidentSummary } from "./accidents-common/accident-summary";
import { AtmosphericCondition } from "../../../../common/enum/accident/atmospheric-condition";
import { CollisionType } from "../../../../common/enum/accident/collision-type";
import { MapPosition } from "../map-common/map-position";
import { Coordinate } from "../map-common/coordinate";
import { MapPointIcon } from "../map-common/map-point-icon";
import { AccidentMapConfig } from "./accidents-map-config";
import { TranslateService } from "@ngx-translate/core";

export class AccidentMapContent implements MapContentInterface {
  private conf: AccidentMapConfig;
  private weatherFilters: number[];
  private weatherFiltersMap: string[];
  private collisionMap: string[];
  private icon: MapPointIcon;
  private map: L.Map;
  private markers: L.MarkerClusterGroup;
  private data: AccidentSummary[];
  private covered: MapPosition;

  constructor(private httpRequestService: HttpRequestService, private translate: TranslateService) {
    this.conf = new AccidentMapConfig();
    this.data = [];
    this.weatherFilters = [];
    this.markers = L.markerClusterGroup({ chunkedLoading: true });
    this.icon = new MapPointIcon(this.conf.ICON_SIZE, this.conf.ICON_OFFSET, this.conf.ICON_URL);
    this.collisionMap = new Array<string>(
      "empty",
      "Deux véhicules - frontale",
      "Deux véhicules - par l’arrière",
      "Deux véhicules - par le coté",
      "Trois véhicules et plus – en chaîne",
      "Trois véhicules et plus  - collisions multiples",
      "Autre collision",
      "Sans collision"
    );
  }

  public onMapReady(map: L.Map) {
    this.map = map;
    this.map.addLayer(this.markers);
    this.getMapContentAndDraw();
    this.data = [{ id: 1, location: { address: "miaou", latitude: 44.8635, longitude: -0.6290 }, collisionType: "miaou", climatology: { luminosity: "robert", atmosphericCondition: "NORMAL" } }];
    this.drawMarkerCluster([{ id: 1, location: { address: "miaou", latitude: 44.8635, longitude: -0.6290 }, collisionType: "miaou", climatology: { luminosity: "robert", atmosphericCondition: "NORMAL" } }]);
    this.map.on("moveend", () => {
      this.getMapContentAndDraw();
    });
  }

  public reDraw(): void {
    this.markers.clearLayers();
    this.drawMarkerCluster(this.data);
  }

  public setWeatherFilters(weatherFilters: number[]): void {
    this.weatherFilters = weatherFilters;
  }

  private getMapPosition(): MapPosition {
    const bounds: L.LatLngBounds = this.map.getBounds();
    const NorthWest: L.LatLng = bounds.getNorthWest();
    const SouthdEast: L.LatLng = bounds.getSouthEast();
    return new MapPosition(new Coordinate(NorthWest.lat, NorthWest.lng), new Coordinate(SouthdEast.lat, SouthdEast.lng));
  }

  private forgeRequest(limit: number, offset: number, area: MapPosition): RequestForm {
    const request: RequestForm = {
      path: "traffics/accidents",
      params: [
        { key: "limit", value: limit.toString() },
        { key: "offset", value: offset.toString() },
        {
          key: "areas", value: "[[" + area.topLeft.latitude + "|" + area.topLeft.longitude + "]|["
          + area.bottomRight.latitude + "|" + area.bottomRight.longitude + "]]"
        }
      ]
    };
    return request;
  }

  private getMapContentAndDraw(): void {
    const here: MapPosition = this.getMapPosition();
    if (typeof (this.covered) === "undefined") {
      this.covered = here;
      this.getMapSquareAndDraw(here);
      return;
    }
    if (here.isIn(this.covered)) {
      return;
    } else {
      this.covered.getMissingAreas(here).forEach((item, index, array) => {
        this.covered.extendWith(item);
        this.getMapSquareAndDraw(item);
        return;
      });
    }
  }

  private getMapSquareAndDraw(area: MapPosition, limit: number = 1, offset: number = 0) {
    this.httpRequestService.getRequestData(this.forgeRequest(limit, offset, area))
      .then((answer: string) => {
        const elasticLimit: number = 10000;
        const subRequestLimit = 1000;
        const response = JSON.parse(answer);
        const result = response["results"] as AccidentSummary[];
        // If we have enough capacity to treat the data, we do it
        if ((response["total"] < subRequestLimit || offset > 0)) {
          // check if we already have data or then request it again
          if (limit > 1) {
            this.drawMarkerCluster(result);
            this.data.concat(result);
          } else {
            this.getMapSquareAndDraw(area, subRequestLimit);
          }
        } else
          // If we need several request but still bellow the limit of the server we launch them
          if (response["total"] < elasticLimit) {
            while (response["total"] > 0) {
              offset = offset + limit;
              this.getMapSquareAndDraw(area, subRequestLimit, offset);
              response["total"] -= limit;
            }
            // If we need something over the server capacity we split our area in four and to it all over again
          } else {
            area.splitFour().forEach((item, index, array) => {
              // TODO: uncomment bellow when we get accurate data
              // this.getMapSquareAndDraw(item);
            });
          }

      })
      // TODO: check though a server or method if any error in answer : this.checkAnswer(answer)
      .catch((err: any) => { alert("Data not available ==> " + err); });
  }

  private async drawMarkerCluster(mapContent: AccidentSummary[]): Promise<void> {
    const points: L.Marker[] = [];
    for (const item of mapContent) {
      if (this.filterCompliant(item)) {
        const lat_lon = [item.location.latitude, item.location.longitude] as L.LatLngExpression;
        const point = L.marker(lat_lon, this.icon);
        point.bindPopup(await this.getPopUpContent(item));
        points.push(point);
      }
    }
    this.markers.addLayers(points);
  }

  private async getPopUpContent(point: AccidentSummary): Promise<string> {
    const weather: string = await this.translate.get("home.container-1.title").first().toPromise();
    return "<h6>" + point.location.address + "</h6>" +
      "<hr>" +
      "<b>meteo</b>: " + weather +
      "<br>" +
      "<b>type de collision</b>: " + this.collisionMap[CollisionType[point.collisionType]];
  }

  private filterCompliant(item: AccidentSummary): boolean {
    console.log(item.climatology.atmosphericCondition);
    console.log(this.weatherFilters);
    console.log(this.weatherFilters.indexOf(AtmosphericCondition[item.climatology.atmosphericCondition]));
    return this.weatherFilters.indexOf(AtmosphericCondition[item.climatology.atmosphericCondition]) >= 0;
  }
}
