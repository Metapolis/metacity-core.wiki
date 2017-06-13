import { Component } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import { Link } from "../../common/link";

@Component({
  selector: "header-visualisation-form",
  templateUrl: "./visualisation-form.component.html",
  styleUrls: ["../header.component.scss"],
})
export class VisualisationFormComponent {
  private searchLink: Link = { src: "catalog", text: "app.visualisation-form.searchLink.text" };

  constructor(private translate: TranslateService) {
  }
}
