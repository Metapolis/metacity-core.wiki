import { Component } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import { AssetService } from "../../../shared/asset.service";
import { Link } from "../../../common/link";
import { Image } from "../../../common/image";

/**
 * Represents menu of generic component
 */
@Component({
  selector: "overview-generic-nav-panel",
  templateUrl: "generic-nav-panel.component.html",
  styleUrls: ["generic-nav-panel.component.scss"]
})
export class GenericNavPanelComponent {

  // TODO No object declaration here !
  /** Links of menu on the left panel  */
  private visuallinks: Array<{ link: Link, img: Image }> = [
    {
      link: new Link("/404", "overview.generic-nav-panel.dashboard"),
      img: new Image(this.assets.home.src, this.assets.home.alt)
    },
    {
      link: new Link("/404", "overview.generic-nav-panel.integrate"),
      img: new Image(this.assets.code.src, this.assets.code.alt)
    },
    {
      link: new Link("/404", "overview.generic-nav-panel.search"),
      img: new Image(this.assets.search.src, this.assets.search.alt)
    },
    {
      link: new Link("/404", "overview.generic-nav-panel.map"),
      img: new Image(this.assets.worldwide.src, this.assets.worldwide.alt)
    },
  ];

  /**
   * Constructor
   * /!\ Injection by angular core (private declaration)
   *
   * @param assets Injected assets service
   */
  constructor(private assets: AssetService) { }
}
