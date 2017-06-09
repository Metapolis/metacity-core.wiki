import * as d3 from "d3-request";
import { MapContent } from "../map-specific";
import * as fmt from "sprintf-js";

import { HttpRequestService } from "../../../../shared/http-request.service";
import { RequestForm } from "../../../../common/request-form";
import { AccidentSummary } from "./data-format/accident-summary";
import { AtmosphericCondition } from "./data-format/enum/atmospheric-condition";
import { CollisionType } from "./data-format/enum/collision-type";
import { MapPosition } from "./data-format/map-position";

interface InitialBoundsInterface {
  northWest: L.LatLng;
  southEast: L.LatLng;
}
const ICON_SIZE: number = 50;
const ICON_OFFSET: number = 25;
const ONE_HUNDRED_THOUSAND: number = 100000;

export class AccidentMapContent implements MapContent {
  private weatherFilters: number[];
  private weatherFiltersMap: string[];
  private collisionMap: string[];
  private icon: {
    icon: L.Icon
  };
  private map: L.Map;
  private layers: L.Layer[];
  private layerGroup: L.LayerGroup;
  private boundaries: L.LatLngBounds;

  constructor(private httpRequestService: HttpRequestService) {
    this.weatherFilters = Array.from({ length: 9 }, (v, k) => k + 1);
    this.layers = new Array<L.Layer>();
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
    this.getMapContentAndDraw();
    this.map.on("moveend", () => {
      this.layerGroup.clearLayers();
      this.layers = [];
      this.getMapContentAndDraw();
    });
  }

  public refresh(): void {
    this.layerGroup.clearLayers();
    this.layers = [];
    this.getMapContentAndDraw();
  }

  public setWeatherFilters(weatherFilters: number[]): void {
    this.weatherFilters = weatherFilters;
  }

  private getMapPosition(): MapPosition {
    const bounds: L.LatLngBounds = this.map.getBounds();
    const NorthWest: L.LatLng = bounds.getNorthWest();
    const SouthdEast: L.LatLng = bounds.getSouthEast();
    const mapPosition: MapPosition = {
      topLeft: {
        latitude: NorthWest.lat,
        longitude: NorthWest.lng
      },
      bottomRight: {
        latitude: SouthdEast.lat,
        longitude: SouthdEast.lng
      }
    };
    return mapPosition;
  }

  private getMapContentAndDraw(): void {
    const mapPosition: MapPosition = this.getMapPosition();
    const tempRequest: RequestForm = {
      path: "traffics/accidents",
      params: [
        { key: "limit", value: "999" },
        { key: "offset", value: "50" },
        {
          key: "areas", value: "[[" + mapPosition.topLeft.latitude + "|" + mapPosition.topLeft.longitude + "]|["
          + mapPosition.bottomRight.latitude + "|" + mapPosition.bottomRight.longitude + "]]"
        }
      ]
    };
    // waiting for a real server communication we will continue to use mock data
    this.httpRequestService.getRequestData(tempRequest)
      .then((answer: string) => {
        // TODO: check though a server or method if any error in answer : this.checkAnswer(answer)
        const data = JSON.parse(answer)["results"] as AccidentSummary[];
        this.drawMarkerCluster(data);
        // this.draw(data);
      })
      .catch((err: any) => { alert("Data not available ==> " + err); });
  }

  public draw(mapContent: AccidentSummary[]): void {
    mapContent.forEach((item, index, array) => {
      if (this.weatherFilters.indexOf(AtmosphericCondition[item.climatology.atmosphericCondition]) >= 0) {
        const lat_lon = [item.location.latitude, item.location.longitude] as L.LatLngExpression;
        const layer = L.marker(lat_lon, this.icon);
        layer.bindPopup(this.getPopUpContent(item));
        this.layers.push(layer);
      }
    });
    this.layerGroup = L.layerGroup(this.layers);
    this.layerGroup.addTo(this.map);
  }

  public drawMarkerCluster(mapContent: AccidentSummary[]): void {
    const markers = L.markerClusterGroup();
    mapContent.forEach((item, index, array) => {
        const lat_lon = [item.location.latitude, item.location.longitude] as L.LatLngExpression;
        markers.addLayer(L.marker(lat_lon, this.icon));
    });
    this.map.addLayer(markers);
  }

  private getPopUpContent(point: AccidentSummary): string {
    return "<h6>" + point.location.address + "</h6>" +
      "<hr>" +
      "<b>meteo</b>: " + this.weatherFiltersMap[AtmosphericCondition[point.climatology.atmosphericCondition]] +
      "<br>" +
      "<b>type de collision</b>: " + this.collisionMap[CollisionType[point.collisionType]];

  }
}
