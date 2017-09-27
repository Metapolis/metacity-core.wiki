import { Component } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import { MapContentService } from "../../../shared/map-content.service";
import { LocationService } from "../../../../shared/location.service";

/** side panel with buttons to change the visible election map */
@Component({
  selector: "overview-election-map-filters",
  templateUrl: "./election-map-filters.component.html",
  styleUrls: ["./election-map-filters.component.scss", "../../generique-filters.component.scss"]
})
export class ElectionMapFiltersComponent {

  /** election to display on the map */
  private current_election_layer;

  /**
   * buttons to access different data map analysis
   * @return {Array<{button: string, value: string}>}
   */
  private buttonListElections: Array<{ label: string, value: string }> = [
    {label: "overview.election-map-filters.charts.1-2012", value: "election-2012/1"},
    {label: "overview.election-map-filters.charts.2-2012", value: "election-2012/2"},
    {label: "overview.election-map-filters.charts.1-2017", value: "election-2017/1"},
    {label: "overview.election-map-filters.charts.2-2017", value: "election-2017/2"},
  ];

  /**
   * Constructor with parameters
   * @param mapcontentservice set selected map available in map view
   * @param locationService service to set the default location to be used for maps and customisation
   * @param translate translator service
   */
  constructor(private mapcontentservice: MapContentService, private locationService: LocationService, private translate: TranslateService) { }

  /**
   * Change presidential year/round to display
   * @param selected election to display on the map
   */
  public goTo(selected: string) {
    if (selected !== this.current_election_layer) {
      this.setCurrentElectionLayer(selected);
      this.setRoundFilterService();
    }
  }

  /**
   * set current_election_layer
   * @param selected election to display on the map
   */
  public setCurrentElectionLayer(selected: string) {
    this.current_election_layer = selected;
  }

  /**
   * update electionMapControl with current election layer to display
   */
  public setRoundFilterService() {
    this.mapcontentservice.electionMapControl.setRoundFilter(this.current_election_layer);
  }
}
