import { Component } from "@angular/core";

import { BreadcrumbService } from "ng2-breadcrumb/ng2-breadcrumb";

import { AssetService } from "../../shared/asset.service";

/** Breadcrumb to display path to route */
@Component({
  selector: "header-breadcrumb",
  templateUrl: "./breadcrumb.component.html",
  styleUrls: ["./breadcrumb.component.scss"]
})
export class BreadcrumbComponent {
  /**
   * Constructor with parameters
   * @param assets contains method to perform getter of assets
   * @param breadcrumbService service to generate path to route with links in html
   */
  constructor(private assets: AssetService, private breadcrumbService: BreadcrumbService) { }
}
