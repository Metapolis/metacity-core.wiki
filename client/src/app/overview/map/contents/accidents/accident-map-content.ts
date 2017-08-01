import * as d3 from "d3-request";
import * as fmt from "sprintf-js";
// import {Observable} from "rxjs/Observable";

import { HttpRequestService } from "../../../../shared/http-request.service";
import { ConfigurationService } from "../../../../shared/configuration.service";
import { MapContentInterface } from "../map-content-interface";
import { RequestForm } from "../../../../common/request-form";
import { AccidentSummary } from "./accidents-common/accident-summary";
import { AtmosphericCondition } from "../../../../common/enum/accident/atmospheric-condition";
import { CollisionType } from "../../../../common/enum/accident/collision-type";
import { MapPosition } from "../map-common/map-position";
import { Coordinate } from "../map-common/coordinate";
import { MapPointIcon } from "../map-common/map-point-icon";
import { TranslateService } from "@ngx-translate/core";

/**
 * Print a map with all the accidents
 * @param  {HttpRequestService}   privatehttpRequestService HttpRequest service needed to request the data
 * @param  {TranslateService}     privatetranslate          Translation service
 * @param  {ConfigurationService} privateconf               All the configuration for the server
 */
export class AccidentMapContent implements MapContentInterface {
  private httpRequestService: HttpRequestService;
  private translate: TranslateService;
  private conf: ConfigurationService;
  private weatherFilters: AtmosphericCondition[] = [];
  private icon: MapPointIcon = new MapPointIcon(this.conf.mapConf.ICON_SIZE, this.conf.mapConf.ICON_OFFSET, this.conf.mapConf.ICON_URL);
  private markersOnMap: L.MarkerClusterGroup = L.markerClusterGroup({ chunkedLoading: true });
  private dataLocalyStored: AccidentSummary[] = [];
  private areaAlreadyLoaded: MapPosition;
  private map: L.Map;
  // private weatherFiltersMap: string[];
  // private collisionMap: string[];

  constructor(httpRequestService: HttpRequestService, translate: TranslateService, conf: ConfigurationService) {
    this.httpRequestService = httpRequestService;
    this.translate = translate;
    this.conf = conf;
  }

  /**
   * overide - see MapContentInterface
   * @param {L.Map} map The map we will edit
   */
  public onMapReady(map: L.Map): void {
    this.map = map;
    // Create the layer for the points
    this.map.addLayer(this.markersOnMap);
    // Add the points to the layer and draw it on the map
    this.getMapContentAndDraw();
    // If map move, draw the missing areas
    this.map.on("moveend", () => {
      this.getMapContentAndDraw();
    });
  }

  /**
   * Remove points from the layer and print it agin from local data
   */
  public reDraw(): void {
    this.markersOnMap.clearLayers();
    this.drawMarkerCluster(this.dataLocalyStored);
  }

  /**
   * Set the filter for weather
   * @param {AtmosphericCondition[]} weatherFilters List of the activ weather filters
   */
  public setWeatherFilters(weatherFilters: AtmosphericCondition[]): void {
    this.weatherFilters = weatherFilters;
  }

  /**
   * get the current map position from the map itself
   * @return {MapPosition} the object with the top left and bottow right Coordinate of the map
   */
  private getMapPosition(): MapPosition {
    const bounds: L.LatLngBounds = this.map.getBounds();
    const NorthWest: L.LatLng = bounds.getNorthWest();
    const SouthdEast: L.LatLng = bounds.getSouthEast();
    return new MapPosition(new Coordinate(NorthWest.lat, NorthWest.lng), new Coordinate(SouthdEast.lat, SouthdEast.lng));
  }

  /**
   * Return the request form to be sent to the http server in order to get the data
   * @param  {number}      limit  number of result requested
   * @param  {number}      offset starting point of the results
   * @param  {MapPosition} area   what is the area of the map needed
   * @return {RequestForm}        the form request to be givent to httpRequestService
   */
  private forgeRequest(limit: number, offset: number, area: MapPosition): RequestForm {
    const mustParams: Map<string, string[]> = new Map<string, string[]>();
    mustParams.set("limit", [limit.toString()]);
    mustParams.set("offset", [offset.toString()]);
    mustParams.set("area", [
      "[[" + area.topLeft.latitude + "|" + area.topLeft.longitude + "]|["
      + area.bottomRight.latitude + "|" + area.bottomRight.longitude + "]]"
    ]);

    const request: RequestForm =
      new RequestForm("traffics/accidents", mustParams);

    return request;
  }

  private getMapContentAndDraw(): void {
    const here: MapPosition = this.getMapPosition();
    if (typeof (this.areaAlreadyLoaded) === "undefined") {
      this.areaAlreadyLoaded = here;
      this.getMapSquareAndDraw(here);
      return;
    }
    if (here.isIn(this.areaAlreadyLoaded)) {
      return;
    } else {
      this.areaAlreadyLoaded.getMissingAreas(here).forEach((item, index, array) => {
        this.areaAlreadyLoaded.extendWith(item);
        this.getMapSquareAndDraw(item);
      });
      return;
    }
  }

  private getMapSquareAndDraw(area: MapPosition, limit: number = 1, offset: number = 0) {
    this.httpRequestService.getRequestData(this.forgeRequest(limit, offset, area))
      .then((answer: string) => {
        const elasticLimit: number = this.conf.mapConf.ELASTIC_LIMIT;
        const subRequestLimit = this.conf.mapConf.SUB_REQUEST_LIMIT;
        const response = JSON.parse(answer);
        const result = response["results"] as AccidentSummary[];
        // If we have enough capacity to process the data, we do it
        if ((response["total"] < subRequestLimit || (limit > 1 && limit <= subRequestLimit)) || offset > 0) {
          // check if we already have data or then request it again
          if (limit > 1) {
            this.drawMarkerCluster(result);
            this.dataLocalyStored = this.dataLocalyStored.concat(result);
          } else {
            this.getMapSquareAndDraw(area, subRequestLimit, offset);
          }
        } else
          // If we need several request but still bellow the limit of the server we launch them
          if (response["total"] < elasticLimit) {
            while (response["total"] > 0) {
              this.getMapSquareAndDraw(area, subRequestLimit, offset);
              offset = offset + subRequestLimit;
              response["total"] -= subRequestLimit;
            }
            // If we need something over the server capacity we split our area in four and to it all over again
          } else {
            area.splitFour().forEach((item, index, array) => {
              this.getMapSquareAndDraw(item);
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
    this.markersOnMap.addLayers(points);
  }

  private async getPopUpContent(point: AccidentSummary): Promise<string> {
    const weather: string = await this.translate.get("common.enum.accident.atmospheric-condition."
      + point.climatology.atmosphericCondition).first().toPromise();
    const collision: string = await this.translate.get("common.enum.accident.collision-type."
      + point.collisionType).first().toPromise();
    return "<h6>" + point.location.address + "</h6>" +
      "<hr>" +
      "<b>meteo</b>: " + weather +
      "<br>" +
      "<b>type de collision</b>: " + collision;
  }

  private filterCompliant(item: AccidentSummary): boolean {
    return this.weatherFilters.indexOf(AtmosphericCondition[item.climatology.atmosphericCondition]) >= 0;
  }
}
