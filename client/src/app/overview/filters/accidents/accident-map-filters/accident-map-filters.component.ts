import { Component, OnInit } from "@angular/core";
import { Ng2SelectModule } from "ng2-material-select";
import "hammerjs";

import { MapContentService } from "../../../shared/map-content.service";
import { LocationService } from "../../../../shared/location.service";
import { AtmosphericCondition } from "../../../../common/enum/accident/atmospheric-condition";
import { WeatherFiltersElement } from "./weather-filters-element";

@Component({
  selector: "overview-accident-map-filters",
  templateUrl: "./accident-map-filters.component.html",
  styleUrls: ["../../generique-filters.component.scss"]
})
/**
 * Filter panel to select which accident has to be printed on the map
 * @param  {MapContentService} privatemapcontentservice Dependency injection. See services
 * @param  {LocationService}   privatelocationService   Dependency injection. See services
 */
export class AccidentMapFiltersComponent implements OnInit {
  // private vehicules = [
  //   { value: "voiture", id: 0 },
  //   { value: "vélo", id: 1 },
  //   { value: "bus", id: 2 }
  //
  // ];

  // Not needed yet but still visible in html so we have to let it as it is
  private multipleValuesModel = [
    { value: "voiture", id: 0 },
    { value: "vélo", id: 1 },
    { value: "bus", id: 2 }
  ];

  private weatherFiltersList: WeatherFiltersElement[];
  private atmosphericConditionEnum: typeof AtmosphericCondition = AtmosphericCondition;

  constructor(private mapcontentservice: MapContentService, private locationService: LocationService) { }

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
   * Change one element in the filter liste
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

  /**
   * place all filter available in atompheric condition enum to true
   */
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

  /**
   * Send to the map the list of filter which are true
   */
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

  /**
   * start the map service for accident map. Needed to have the control available.
   */
  private initMapControl(): void {
    this.mapcontentservice.setSelectedMap("accident-map");
    this.mapcontentservice.getMapContent();
  }

}
