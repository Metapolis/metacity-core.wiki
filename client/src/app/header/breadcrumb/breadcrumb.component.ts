import { Component } from "@angular/core";

import { BreadcrumbService } from "ng2-breadcrumb/ng2-breadcrumb";

import { AssetService } from "../../shared/asset.service";

@Component({
  selector: "header-breadcrumb",
  templateUrl: "./breadcrumb.component.html",
  styleUrls: ["./breadcrumb.component.scss"]
})
export class BreadcrumbComponent {

  constructor(private assets: AssetService, private breadcrumbService: BreadcrumbService) { }

}
