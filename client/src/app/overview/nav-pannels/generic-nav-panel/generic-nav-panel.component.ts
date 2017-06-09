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
      link: {src: "/404", text: "overview.generic-nav-panel.dashboard"},
      img: { src: this.assets.home.src, alt: this.assets.home.alt }
    },
    {
      link: {src: "/404", text: "overview.generic-nav-panel.integrate"},
      img: { src: this.assets.code.src, alt: this.assets.code.alt }
    },
    {
      link: {src: "/404", text: "overview.generic-nav-panel.search"},
      img: { src: this.assets.search.src, alt: this.assets.search.alt }
    },
    {
      link: {src: "/404", text: "overview.generic-nav-panel.map"},
      img: { src: this.assets.worldwide.src, alt: this.assets.worldwide.alt }
    },
  ];

  constructor(private assets: AssetService, private translate: TranslateService) {}
}
