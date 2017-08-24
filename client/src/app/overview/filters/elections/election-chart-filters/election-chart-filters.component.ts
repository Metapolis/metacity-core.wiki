import { Component } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import { LocationService } from "../../../../shared/location.service";

@Component({
  selector: "overview-election-chart-filters",
  templateUrl: "./election-chart-filters.component.html",
  styleUrls: ["../../generic-filters.component.scss"]
})
export class ElectionChartFiltersComponent {

  public buttonListElections: Array<{ label: string }> = [
    {label: "overview.election-chart-filters.charts.1-2012"},
    {label: "overview.election-chart-filters.charts.2-2012"},
    {label: "overview.election-chart-filters.charts.1-2017"},
    {label: "overview.election-chart-filters.charts.2-2017"},
  ];

  constructor(public locationService: LocationService, private translate: TranslateService) { }
}
