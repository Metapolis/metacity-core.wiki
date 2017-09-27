import { Component } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import { LocationService } from "../../../../shared/location.service";

/** side panel with buttons to change the visible accident chart */
@Component({
  selector: "overview-accident-chart-filters",
  templateUrl: "./accident-chart-filters.component.html",
  styleUrls: ["../../generique-filters.component.scss"]
})
export class AccidentChartFiltersComponent {

  /**
   * buttons to access different data chart analysis
   * @return {Array<{button: string}>}
   */
  public buttonList: Array<{button: string}> = [
    {button: "overview.accident-chart-filters.charts.casualities"},
    {button: "overview.accident-chart-filters.charts.progression"},
    {button: "overview.accident-chart-filters.charts.luminosity"},
    {button: "overview.accident-chart-filters.charts.vehicle-type"},
    {button: "overview.accident-chart-filters.charts.weather-condition"},
    {button: "overview.accident-chart-filters.charts.victims-age"},
  ];

  /**
   * Constructor with parameters
   * @param locationService service to set the default location to be used for maps and customisation
   * @param translate translator service
   */
  constructor(private locationService: LocationService, private translate: TranslateService) { }
}
