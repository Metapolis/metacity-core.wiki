import { Component } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import { AssetService } from "../../shared/asset.service";
import { Link } from "../../common/link";

/** Card with list of available data analysis subjects */
@Component({
  selector: "app-container-2",
  templateUrl: "./container-2.component.html",
  styleUrls: ["../home.component.scss"],
})
export class Container2Component {
  /** List of available catogories */
  private thematicsLinks1: Link[] = [
    new Link("/", "home.container-2.category.accessibility"),
    new Link("/", "home.container-2.category.town-planning"),
    new Link("/", "home.container-2.category.territory"),
    new Link("/", "home.container-2.category.citizenship"),
    new Link("/", "home.container-2.category.economy"),
    new Link("/", "home.container-2.category.education-young"),
  ];
  /** List of available categories */
  private thematicsLinks2: Link[] = [
    new Link("/", "home.container-2.category.environment"),
    new Link("/", "home.container-2.category.sports-leisure"),
    new Link("/", "home.container-2.category.health"),
    new Link("/", "home.container-2.category.security"),
    new Link("/", "home.container-2.category.mobility"),
    new Link("/", "home.container-2.category.culture-tourism"),
  ];
  /**
   * Constructor with parameters
   * @param assets contains method to perform getter of assets
   * @param translate translator service
   */
  constructor(private assets: AssetService, private translate: TranslateService) { }

}
