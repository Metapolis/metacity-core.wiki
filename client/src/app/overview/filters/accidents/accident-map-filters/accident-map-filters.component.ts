import { Component, OnInit } from "@angular/core";
import "hammerjs";

import { MapContentService } from "../../../shared/map-content.service";
import { LocationService } from "../../../../shared/location.service";
import { AtmosphericCondition } from "../../../../common/enum/accident/atmospheric-condition";
import { WeatherFiltersElement } from "./weather-filters-element";

/**
 * Filter panel to select which accident has to be printed on the map
 * @param  {MapContentService} privatemapcontentservice Dependency injection. See services
 * @param  {LocationService}   privatelocationService   Dependency injection. See services
 */
@Component({
  selector: "overview-accident-map-filters",
  templateUrl: "./accident-map-filters.component.html",
  styleUrls: ["../../generique-filters.component.scss"]
})
export class AccidentMapFiltersComponent implements OnInit {
  /** list of weathers conditions */
  private weatherFiltersList: WeatherFiltersElement[];
  /** enum of atmospheric conditions SUNNY,RAINY,... */
  private atmosphericConditionEnum: typeof AtmosphericCondition = AtmosphericCondition;

  /** Apply filters on data displayed on the map. Based on the options selected by the user */
  constructor(private mapcontentservice: MapContentService, private locationService: LocationService) { }

  /** OnInit event */
  public ngOnInit() {
    // launch the map service to be able to control it back
    this.initMapControl();
    // set filter to zero in case it has been already been seted by the service (previous usage)
    this.resetWeatherFilter();
    // Send filters to the map
    this.setWeatherFilterOnMap();
  }

  /**
   * Called when a filter is toggled on the web interface. Set the new value and send it to the map
   * @param  {HTMLInputElement} currentlyToggledFilter new value of the filer and filter id.
   */
  private check(currentlyToggledFilter: HTMLInputElement): void {
    this.setOneWeatherFilter(Number(currentlyToggledFilter.value), currentlyToggledFilter.checked);
    this.setWeatherFilterOnMap();
  }

  /**
   * Change one element in the filter list
   * @param {number}  code  html id of the filter
   * @param {boolean} value value of the filter
   */
  public setOneWeatherFilter(htmlCode: number, value: boolean): void {
    for (const element in this.weatherFiltersList) {
      if (this.weatherFiltersList[element].htmlCode === htmlCode) {
        this.weatherFiltersList[element].value = value;
      }
    }
  }

  /** Place all filters available in atompheric condition enum to true */
  public resetWeatherFilter(): void {
    this.weatherFiltersList = [];
    for (const item in AtmosphericCondition) {
      if (Number(item)) {
        this.weatherFiltersList.push(new WeatherFiltersElement(
          Number(item),
          AtmosphericCondition[AtmosphericCondition[item]],
          true
        ));
      }
    }
  }

  /** Send to the map the list of filter which are true */
  public setWeatherFilterOnMap(): void {
    const list: AtmosphericCondition[] = [];
    for (const element of this.weatherFiltersList) {
      if (element.value) {
        list.push(element.code);
      }
    }
    console.log(list);
    this.mapcontentservice.accidentMapControl.setWeatherFilter(list);
  }

  /** Start the map service for accident map. Needed to have the control available. */
  private initMapControl(): void {
    this.mapcontentservice.setSelectedMap("accident-map");
    this.mapcontentservice.getMapContent();
  }

}
