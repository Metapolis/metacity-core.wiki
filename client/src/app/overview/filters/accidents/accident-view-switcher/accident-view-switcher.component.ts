import { Component } from "@angular/core";
import { Link } from "../../../../common/link";

/**
 * Represents a switcher button on accident overview
 */
@Component({
  selector: "app-accident-view-switcher",
  templateUrl: "./accident-view-switcher.component.html",
})
export class AccidentViewSwitcherComponent {

  /**
   * List of link for buttons
   */
  private links: Link[];

  /**
   * Default constructor
   */
  constructor() {
    this.links = [
      new Link("../carte", "app.accident-view-switcher.map"),
      new Link("../analyse", "app.accident-view-switcher.analysis")];
  }

}
