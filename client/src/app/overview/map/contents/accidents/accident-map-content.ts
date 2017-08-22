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
import { Injectable } from "@angular/core";
import { Observable } from "rxjs/Rx";

/**
 * Print a map with all the accidents
 */
export class AccidentMapContent implements MapContentInterface {

  /**
   * List of weather filters
   *
   * @type {Array}
   */
  private weatherFilters: AtmosphericCondition[] = [];

  /**
   * Accident map point icon
   * @type {MapPointIcon}
   */
  private icon: MapPointIcon = new MapPointIcon(this.conf.mapConf.ICON_SIZE, this.conf.mapConf.ICON_OFFSET, this.conf.mapConf.ICON_URL);

  /**
   * Liflet configuration for marker
   *
   * @type {L.MarkerClusterGroup}
   */
  private markersOnMap: L.MarkerClusterGroup = L.markerClusterGroup({
    chunkedLoading: true
  });

  /**
   *  List of cached accident summary
   *  Use to optimize performance, avoid useless call
   *
   * @type {Array}
   */
  private dataLocallyStored: AccidentSummary[] = [];

  /**
   * Already loaded area use to determine the localization of loaded data
   */
  private alreadyLoadedArea: MapPosition;

  /**
   * Global liflet map
   */
  private map: L.Map;

  /**
   * Constructor
   * /!\ Services injected by angular core
   *
   * @param  {HttpRequestService}   httpRequestService HttpRequest service needed to request the data
   * @param  {TranslateService}     translate          Translation service
   * @param  {ConfigurationService} conf               All the configuration for the server
   */
  constructor(private httpRequestService: HttpRequestService, private translate: TranslateService, private conf: ConfigurationService) { }

  /**
   * override - see MapContentInterface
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
    this.drawMarkerCluster(this.dataLocallyStored);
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
    mustParams.set("areas", [area.toSerializedString()]);
    return new RequestForm("traffics/accidents", mustParams);
  }

  /**
   * get the needed data for the current map position and push it on the map
   */
  private getMapContentAndDraw(): void {
    // save as here the current position of the map
    const here: MapPosition = this.getMapPosition();
    // if first time then it become the already loaded and load the data of course
    if (typeof (this.alreadyLoadedArea) === "undefined") {
      // Draw the data
      this.alreadyLoadedArea = here;
      // and save it
      this.getMapSquareAndDraw(here);
      // if some part are missing we get it and load the data for each of them
    } else if (!here.isIn(this.alreadyLoadedArea)) {
      this.alreadyLoadedArea.getMissingAreas(here).forEach((item, index, array) => {
        this.alreadyLoadedArea.extendWith(item);
        this.getMapSquareAndDraw(item);
      });
    }
  }

  /**
   * For one square we request the data to the server and load it to the map and local storage.
   * @param {MapPosition} area   The square we want to download
   * @param {number}      limit  [Optional] Max number of data you want to download
   * @param {number}      offset [Optional] From where do you want to start to get the data
   * @return {Promise<void>}     to allow the browser to launch several requests at the same time.
   */
  private getMapSquareAndDraw(area: MapPosition, limit: number = this.conf.mapConf.SUB_REQUEST_LIMIT, offset: number = 0): Promise<void> {
    return Promise.resolve(this.httpRequestService.getRequestData(this.forgeRequest(limit, offset, area))
      .then((answer: string) => {
        const elasticLimit: number = this.conf.mapConf.ELASTIC_LIMIT;
        const subRequestLimit: number = this.conf.mapConf.SUB_REQUEST_LIMIT;
        const response = JSON.parse(answer);
        const result: AccidentSummary[] = response["results"] as AccidentSummary[];
        // If we have enough capacity to process the data or we are aleady requesting data, we process it
        if (response["total"] <= elasticLimit) {
          this.drawMarkerCluster(result);
          this.dataLocallyStored = this.dataLocallyStored.concat(result);
          // If it is the first request, check if others are needed and do it
          if (offset === 0) {
            while (response["total"] > subRequestLimit) {
              offset = offset + subRequestLimit;
              this.getMapSquareAndDraw(area, subRequestLimit, offset);
              response["total"] -= subRequestLimit;
            }
          }
          // If we need something over the server capacity we split our area in four and to it all over again
        } else {
          for (const item of area.splitFour()) {
            this.getMapSquareAndDraw(item);
          }
        }
      })
      // TODO: check though a server or method if any error in answer : this.checkAnswer(answer)
      .catch((err: any) => { alert("Data not available ==> " + err); }));
  }

  /**
   * Litteraly draw the point on the map with some check like the filters
   * @param  {AccidentSummary[]} mapContent list of accident to be drawn
   * @return {Promise<void>}                async wait because of the translation wich need to be sync
   */
  private async drawMarkerCluster(mapContent: AccidentSummary[]): Promise<void> {
    // set the point list
    const points: L.Marker[] = [];
    for (const item of mapContent) {
      if (this.filterCompliant(item)) {
        const lat_lon: L.LatLngExpression = L.latLng(item.location.latitude, item.location.longitude);
        const point: L.Marker = L.marker(lat_lon, this.icon);
        point.bindPopup(await this.getPopUpContent(item));
        points.push(point);
      }
    }
    this.markersOnMap.addLayers(points);
  }

  /**
   * Get the content to be show when we click on a map point
   * @param  {AccidentSummary} point The point which will be improved
   * @return {Promise<string>}       return a promise string due to the await of the translation
   */
  private async getPopUpContent(point: AccidentSummary): Promise<string> {
    const weather: string = await this.translate.get("common.enum.accident.atmospheric-condition."
      + point.climatology.atmosphericCondition).first().toPromise();
    const collision: string = await this.translate.get("common.enum.accident.collision-type."
      + point.collisionType).first().toPromise();
    const weatherField: string = await this.translate.get("overview.map-popup.weather").first().toPromise();
    const collisionField: string = await this.translate.get("overview.map-popup.collision-type").first().toPromise();
    return "<h6>" + point.location.address + "</h6>" +
      "<hr>" +
      "<b>" + weatherField + "</b>: " + weather +
      "<br>" +
      "<b>" + collisionField + "</b>: " + collision;
  }

  /**
   * Return true or false if the current point is compliant with the already set-up filters
   * @param  {AccidentSummary} item The point we are currently checking
   * @return {boolean}              true for compliant/false otherwise
   */
  private filterCompliant(item: AccidentSummary): boolean {
    // We have only on check so far.
    return this.weatherFilters.indexOf(AtmosphericCondition[item.climatology.atmosphericCondition]) >= 0;
  }
}
