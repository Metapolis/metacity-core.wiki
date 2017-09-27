import { Component } from "@angular/core";
import { Link } from "../../../../common/link";

/**
 * Represents a switcher button on election overview
 */
@Component({
  selector: "app-election-view-switcher",
  templateUrl: "./election-view-switcher.component.html",
})
export class ElectionViewSwitcherComponent {

  /**
   * List of link for buttons
   */
  private links: Link[];

  /**
   * Default constructor
   */
  constructor() {
    this.links = [
      new Link("../carte", "app.election-view-switcher.map"),
      new Link("../analyse", "app.election-view-switcher.analysis")];
  }

}
