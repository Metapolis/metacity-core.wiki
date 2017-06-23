import { Component } from "@angular/core";
import { Link } from "../../../../common/link";

@Component({
  selector: "app-election-view-switcher",
  templateUrl: "./election-view-switcher.component.html",
})
export class ElectionViewSwitcherComponent {

  private links: Link[];

  constructor() {
    this.links = [
      {
        src: "../carte",
        text: "La carte"
      },
      {
        src: "../analyse",
        text: "Les analyses"
      }
    ];
  }

}
