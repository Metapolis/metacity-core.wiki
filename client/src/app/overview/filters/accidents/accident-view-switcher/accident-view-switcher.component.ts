import { Component } from "@angular/core";
import { LinkInterface } from "../../../../common/link";

@Component({
  selector: "app-accident-view-switcher",
  templateUrl: "./accident-view-switcher.component.html",
  styleUrls: ["./accident-view-switcher.component.scss"]
})
export class AccidentViewSwitcherComponent {

  private links: LinkInterface[];

  constructor() {
    this.links = [
      {
        src: "/overview/accidents/carte",
        text: "app.accident-view-switcher.map"
      },
      {
        src: "/overview/accidents/analyse",
        text: "app.accident-view-switcher.analysis"
      }
    ];
  }

}
