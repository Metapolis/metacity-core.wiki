import { Component } from "@angular/core";
import { AssetService } from "../../shared/asset.service";

/** List of datasets */
@Component({
  selector: "catalog-container-1",
  templateUrl: "./container-1.component.html",
  styleUrls: ["../catalog.component.scss"]
})
export class Container1Component {

  /**
   * Constructor with parameters
   * @param assets contains method to perform getter of assets
   */
  constructor(private assets: AssetService) {}
}
