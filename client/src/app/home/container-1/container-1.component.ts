import { Component } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import { AssetService } from "../../shared/asset.service";

@Component({
  selector: "app-container-1",
  templateUrl: "./container-1.component.html",
  styleUrls: ["../home.component.scss"],
})
export class Container1Component {
  constructor(private assets: AssetService, private translate: TranslateService) {}
}
