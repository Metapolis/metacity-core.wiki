import { Component } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import { BlockContent } from "./block-content";

@Component({
  selector: "app-container-3",
  templateUrl: "./container-3.component.html",
  styleUrls: ["../home.component.scss"],
})
export class Container3Component {
  private blocks: BlockContent[] = [
    {
      title: "home.container-3.open-source.title",
      text: "home.container-3.open-source.content"
    },
    {
      title: "home.container-3.innovative.title",
      text: "home.container-3.innovative.content"
    },
    {
      title: "home.container-3.scalable.title",
      text: "home.container-3.scalable.content"
    }
  ];

  constructor(private translate: TranslateService) {

  }
}
