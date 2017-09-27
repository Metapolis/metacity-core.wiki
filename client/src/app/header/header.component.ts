import { Component, OnInit } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import { AssetService } from "../shared/asset.service";
import { Link } from "../common/link";
import { MenuService } from "../shared/menu.service";

/** Navbar header */
@Component({
  selector: "app-header",
  templateUrl: "./header.component.html",
  styleUrls: ["./header.component.scss"],
})
export class HeaderComponent implements OnInit {
  /** List of links in the navigation header */
  private navlinks: Link[];
  /** hamburger menu or not? */
  public isCollapsed = true;

  /**
   * Constructor with parameters
   * @param menuService service to generate links in the header navbar
   * @param assets contains method to perform getter of assets
   * @param translate translation Service
   */
  constructor(private menuService: MenuService, private assets: AssetService, private translate: TranslateService) {}

  /** OnInit event */
  public ngOnInit(): void {
    this.getMenu();
  }

  /** call menu service to generate links */
  private async getMenu(): Promise<void> {
    this.navlinks = await this.menuService.getHeaderNavlinks();
  }
}
