import { Component } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import { Link } from "../../common/link";

/** datasets and data analysis searchbar, visible under header navbar */
@Component({
  selector: "header-visualisation-form",
  templateUrl: "./visualisation-form.component.html",
  styleUrls: ["../header.component.scss"],
})
export class VisualisationFormComponent {
  /** link to display all data visualisations */
  private searchLink: Link = new Link("catalog", "app.visualisation-form.searchLink.text");

  /**
   * Constructor with parameters
   * @param translate translator service
   */
  constructor(private translate: TranslateService) {
  }
}
