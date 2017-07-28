import { Component } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import { AssetService } from "../../../shared/asset.service";
import { Link } from "../../../common/link";
import { Img } from "../../../common/img";

@Component({
  selector: "overview-generic-nav-panel",
  templateUrl: "generic-nav-panel.component.html",
  styleUrls: ["generic-nav-panel.component.scss"]
})
export class GenericNavPanelComponent {

  private visuallinks: Array<{ link: Link, img: Img }> = [
    {
      link: new Link("/404", "overview.generic-nav-panel.dashboard"),
      img: new Img(this.assets.home.src, this.assets.home.alt)
    },
    {
      link: new Link("/404", "overview.generic-nav-panel.integrate"),
      img: new Img(this.assets.code.src, this.assets.code.alt)
    },
    {
      link: new Link("/404", "overview.generic-nav-panel.search"),
      img: new Img(this.assets.search.src, this.assets.search.alt)
    },
    {
      link: new Link("/404", "overview.generic-nav-panel.map"),
      img: new Img(this.assets.worldwide.src, this.assets.worldwide.alt)
    },
  ];

  constructor(private assets: AssetService) { }
}
