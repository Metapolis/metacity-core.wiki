import { Component } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import { LocationService } from "../../../../shared/location.service";

/** side panel with buttons to change the visible election chart */
@Component({
  selector: "overview-election-chart-filters",
  templateUrl: "./election-chart-filters.component.html",
  styleUrls: ["../../generique-filters.component.scss"]
})
export class ElectionChartFiltersComponent {

  /**
   * buttons to access different data chart analysis
   * @return {Array<{button: string}>}
   */
  public buttonListElections: Array<{ label: string }> = [
    {label: "overview.election-chart-filters.charts.1-2012"},
    {label: "overview.election-chart-filters.charts.2-2012"},
    {label: "overview.election-chart-filters.charts.1-2017"},
    {label: "overview.election-chart-filters.charts.2-2017"},
  ];

  /**
   * Constructor with parameters
   * @param locationService service to set the default location to be used for maps and customisation
   * @param translate translator service
   */
  constructor(public locationService: LocationService, private translate: TranslateService) { }
}
