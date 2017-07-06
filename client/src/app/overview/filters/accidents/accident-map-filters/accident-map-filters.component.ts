import { Component, OnInit } from "@angular/core";
import { Ng2SelectModule } from "ng2-material-select";
import "hammerjs";

import { MapContentService } from "../../../shared/map-content.service";
import { LocationService } from "../../../../shared/location.service";
import { AtmosphericCondition } from "../../../../common/enum/accident/atmospheric-condition";
import { WeatherFiltersElement } from "./weather-filters-element";
import {AvailableMapList } from "../../../common/enum/available-map-list";

@Component({
  selector: "overview-accident-map-filters",
  templateUrl: "./accident-map-filters.component.html",
  styleUrls: ["../../generique-filters.component.scss"]
})

export class AccidentMapFiltersComponent implements OnInit {
  private vehicules = [
    { value: "voiture", id: 0 },
    { value: "vélo", id: 1 },
    { value: "bus", id: 2 }

  ];

  private multipleValuesModel = [
    { value: "voiture", id: 0 },
    { value: "vélo", id: 1 },
    { value: "bus", id: 2 }
  ];

  private weatherFiltersList: WeatherFiltersElement[];

  constructor(private mapcontentservice: MapContentService, private locationService: LocationService) { }

  public ngOnInit() {
    this.initMapControl();
    this.resetWeatherFilter();
    this.setWeatherFilterOnMap();
  }

  private check(curentBox: HTMLInputElement) {
    this.setOneWeatherFilter(Number(curentBox.value), curentBox.checked);
    this.setWeatherFilterOnMap();
  }

  public setOneWeatherFilter(code: number, value: boolean) {
    for (const element in this.weatherFiltersList) {
      if (this.weatherFiltersList[element]["code"] === code) {
        this.weatherFiltersList[element]["value"] = value;
      }
    }
  }

  public resetWeatherFilter(): void {
    this.weatherFiltersList = [];
    for (const item in AtmosphericCondition) {
      if (Number(item)) {
        //  const name: string = ;
        this.weatherFiltersList.push(new WeatherFiltersElement(
          AtmosphericCondition[item],
          Number(item),
          true
        ));
      }
    }
  }

  public setWeatherFilterOnMap() {
    const list: number[] = [];
    for (const element in this.weatherFiltersList) {
      if (this.weatherFiltersList[element]["value"]) {
        list.push(<number>this.weatherFiltersList[element]["code"]);
      }
    }
    this.mapcontentservice.accidentMapControl.setWeatherFilter(list);
  }

  private initMapControl() {
    this.mapcontentservice.setSelectedMap(AvailableMapList.ACCIDENT_MAP);
    this.mapcontentservice.getMapContent();
  }

}
