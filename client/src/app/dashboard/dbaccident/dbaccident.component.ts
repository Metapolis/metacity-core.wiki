import { Component } from "@angular/core";
import { AssetService } from "../../shared/asset.service";
import { Dataset } from "../../common/dataset";
import { Card } from "../../common/card";
import { MOCK_ACCIDENT_DATASET } from "../shared/mock-dashboard-datasets/mock-accident-dataset";

/** Accident Dashboard  */
@Component({
  selector: "app-dbaccident",
  templateUrl: "./dbaccident.component.html",
  styleUrls: ["./dbaccident.component.scss", "../dashboard.component.scss"]
})
export class DbaccidentComponent {
  /** dataset used for accident based data analysis */
  private datasets;
  /** material card to preview the map */
  private cardMap: Card;
  /** material card to preview the charts */
  private cardGraph: Card;
  /**
   * Constructor with paramaters
   * @param assets contains method to perform getter of assets
   */
  constructor(private assets: AssetService) {
    this.datasets = MOCK_ACCIDENT_DATASET;
    this.cardMap = { title: "app.dbaccident.map.title", link: { src: "/overview/accidents/carte", text: "app.dbaccident.map.link.text" } };
    this.cardGraph = { title: "app.dbaccident.graph.title", link: { src: "/overview/accidents/analyse", text: "app.dbaccident.graph.link.text" } };
  }
}
