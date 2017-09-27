import { Component } from "@angular/core";
import { AssetService } from "../../shared/asset.service";
import { Dataset } from "../../common/dataset";
import { Card } from "../../common/card";
import { MOCK_ELECTION_DATASET } from "../shared/mock-dashboard-datasets/mock-election-dataset";

/** Election Dashboard */
@Component({
  selector: "app-dbelection",
  templateUrl: "./dbelection.component.html",
  styleUrls: ["./dbelection.component.scss", "../dashboard.component.scss"]
})
export class DbelectionComponent {
  /** dataset used for election based data analysis */
  private datasets;
  /** material card to preview the map */
  private cardMap: Card;
  /** material card to preview the charts */
  private cardGraph: Card;
  /**
   * Constructor with parameters
   * @param assets contains method to perform getter of assets
   */
  constructor(private assets: AssetService) {
    this.datasets = MOCK_ELECTION_DATASET;
    this.cardMap = { title: "app.dbelection.map.title", link: { src: "/overview/elections/carte", text: "app.dbelection.map.link.text" } };
    this.cardGraph = { title: "app.dbelection.graph.title", link: { src: "/overview/elections/analyse", text: "app.dbelection.graph.link.text" } };
  }
}
