import { Component } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import { AssetService } from "../../shared/asset.service";

/** presentation of the platform */
@Component({
  selector: "app-container-1",
  templateUrl: "./container-1.component.html",
  styleUrls: ["../home.component.scss"],
})
export class Container1Component {
  /**
   * Constructor with parameters
   * @param assets contains method to perform getter of assets
   * @param traslate translator service
   */
  constructor(private assets: AssetService, private translate: TranslateService) {}
}
