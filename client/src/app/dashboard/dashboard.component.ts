import { Component } from "@angular/core";
import { AssetService } from "../shared/asset.service";

/** Basic Dashboard with sub-routing */
@Component({
  selector: "app-dashboard",
  templateUrl: "./dashboard.component.html",
  styleUrls: ["./dashboard.component.scss"]
})
export class DashboardComponent {
  /**
   * Constructor with parameters
   * @param assets contains method to perform getter of assets
   */
  constructor(private assets: AssetService) {}
}
