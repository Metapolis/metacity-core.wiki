import { Component, Input } from "@angular/core";
import { Link } from "../../../common/link";

/**
 * Represents a default switcher button
 */
@Component({
  selector: "app-filter-view-switcher",
  templateUrl: "./filter-view-switcher.component.html",
  styleUrls: ["../generique-filters.component.scss"]
})
export class FilterViewSwitcherComponent {

  /**
   * List of link on button
   */
  @Input()
  public links: Link[];
}
