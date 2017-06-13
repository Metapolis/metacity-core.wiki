import * as d3 from "d3-request";
import { MapContent } from "../map-specific";
import * as fmt from "sprintf-js";

import { HttpRequestService } from "../../../../shared/http-request.service";
import { RequestForm } from "../../../../common/request-form";
import { AccidentSummary } from "./data-format/accident-summary";
import { AtmosphericCondition } from "./data-format/enum/atmospheric-condition";
import { CollisionType } from "./data-format/enum/collision-type";
import { MapPosition } from "./data-format/map-position";
import { Coordinate } from "./data-format/coordinate";

interface InitialBoundsInterface {
  northWest: L.LatLng;
  southEast: L.LatLng;
}
const ICON_SIZE: number = 50;
const ICON_OFFSET: number = 25;

export class AccidentMapContent implements MapContent {
  private weatherFilters: number[];
  private weatherFiltersMap: string[];
  private collisionMap: string[];
  private icon: {
    icon: L.Icon
  };
  private map: L.Map;
  private markers: L.MarkerClusterGroup;
  private data: AccidentSummary[];
  private covered: MapPosition;

  constructor(private httpRequestService: HttpRequestService) {
    this.data = [];
    this.weatherFilters = Array.from({ length: 9 }, (v, k) => k + 1);
    this.markers = L.markerClusterGroup({ chunkedLoading: true });
    this.icon = {
      icon: L.icon({
        iconSize: [ICON_SIZE, ICON_SIZE],
        iconAnchor: [ICON_OFFSET, ICON_OFFSET],
        iconUrl: "assets/markers.png",
      })
    };

    this.weatherFiltersMap = new Array<string>(
      "empty",
      "Normale",
      "Pluie légère",
      "Pluie forte",
      "Neige - grêle",
      "Brouillard - fumée",
      "Vent fort - tempête",
      "Temps éblouissant",
      "Temps couvert",
      "Autre"
    );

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
    this.map.on("moveend", () => {
      this.refresh();
    });
  }

  public refresh(): void {
    this.markers.clearLayers();
    this.getMapContentAndDraw();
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
      });
    }
    this.getMapSquareAndDraw(here);
  }

  private getMapSquareAndDraw(area: MapPosition, limit: number = 1, offset: number = 0) {
    this.httpRequestService.getRequestData(this.forgeRequest(limit, offset, area))
      .then((answer: string) => {
        console.log(area);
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
            console.log("get other tields");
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
              console.log(response["total"]);
            });
          }

      })
      // TODO: check though a server or method if any error in answer : this.checkAnswer(answer)
      .catch((err: any) => { alert("Data not available ==> " + err); });
  }

  public drawMarkerCluster(mapContent: AccidentSummary[]): void {
    const points: L.Marker[] = [];
    mapContent.forEach((item, index, array) => {
      if (this.filterCompliant(item)) {
        const lat_lon = [item.location.latitude, item.location.longitude] as L.LatLngExpression;
        const point = L.marker(lat_lon, this.icon);
        point.bindPopup(this.getPopUpContent(item));
        points.push(point);
      }
    });
    this.markers.addLayers(points);
  }

  private getPopUpContent(point: AccidentSummary): string {
    return "<h6>" + point.location.address + "</h6>" +
      "<hr>" +
      "<b>meteo</b>: " + this.weatherFiltersMap[AtmosphericCondition[point.climatology.atmosphericCondition]] +
      "<br>" +
      "<b>type de collision</b>: " + this.collisionMap[CollisionType[point.collisionType]];
  }

  private filterCompliant(item: AccidentSummary): boolean {
    return this.weatherFilters.indexOf(AtmosphericCondition[item.climatology.atmosphericCondition]) >= 0;
  }
}
