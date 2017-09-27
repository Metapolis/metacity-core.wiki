import { Component, Input } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import { Card } from "../../../common/card";

/** material design card with link and custom content */
@Component({
  selector: "app-dashboard-card-container",
  templateUrl: "./dashboard-card-container.component.html",
  styleUrls: ["./dashboard-card-container.component.scss", "../../dashboard.component.scss"]
})
export class DashboardCardContainerComponent {

  /** Card holds a title + link for material design html card */
  @Input()
  public card: Card;

  /**
   * Constructor with parameters
   * @param translate translator service
   */
  constructor(translate: TranslateService) {
    this.card = { title: "", link: { src: "", text: "" } };
  }
}
