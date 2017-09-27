import { Component, OnInit } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import { AssetService } from "../../../shared/asset.service";

// TODO: use generic Card component instead
/** Card with wordcloud image */
@Component({
  selector: "app-wordcloud-card-container",
  templateUrl: "./wordcloud-card-container.component.html",
  styleUrls: ["./wordcloud-card-container.component.scss", "../../dashboard.component.scss"]
})
export class WordcloudCardContainerComponent {

  /**
   * Constructor with parameters
   * @param assets contains method to perform getter of assets
   * @param translate translator service
   */
  constructor(private assets: AssetService, private translate: TranslateService) {}
}
