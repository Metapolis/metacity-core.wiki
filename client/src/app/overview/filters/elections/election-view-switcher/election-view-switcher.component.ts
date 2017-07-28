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
      new Link("../carte", "La carte"),
      new Link("../analyse", "Les analyses")];
  }

}
