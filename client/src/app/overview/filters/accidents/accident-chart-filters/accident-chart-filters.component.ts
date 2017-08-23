import { Component } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import { LocationService } from "../../../../shared/location.service";

// TODO Comments !
@Component({
  selector: "overview-accident-chart-filters",
  templateUrl: "./accident-chart-filters.component.html",
  styleUrls: ["../../generic-filters.component.scss"]
})
export class AccidentChartFiltersComponent {

  public buttonList: Array<{button: string}> = [
    {button: "overview.accident-chart-filters.charts.casualities"},
    {button: "overview.accident-chart-filters.charts.progression"},
    {button: "overview.accident-chart-filters.charts.luminosity"},
    {button: "overview.accident-chart-filters.charts.vehicle-type"},
    {button: "overview.accident-chart-filters.charts.weather-condition"},
    {button: "overview.accident-chart-filters.charts.victims-age"},
  ];

  constructor(public locationService: LocationService, private translate: TranslateService) { }
}
