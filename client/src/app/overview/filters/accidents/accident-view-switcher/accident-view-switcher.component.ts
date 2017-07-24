import { Component } from "@angular/core";
import { Link } from "../../../../common/link";

@Component({
  selector: "app-accident-view-switcher",
  templateUrl: "./accident-view-switcher.component.html",
})
export class AccidentViewSwitcherComponent {

  private links: Link[];

  constructor() {
    this.links = [
      {
        src: "../carte",
        text: "app.accident-view-switcher.map"
      },
      {
        src: "../analyse",
        text: "app.accident-view-switcher.analysis"
      }
    ];
  }

}
