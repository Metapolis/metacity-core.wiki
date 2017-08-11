import { Component, Input } from "@angular/core";
import { Link } from "../../../common/link";

@Component({
  selector: "app-filter-view-switcher",
  templateUrl: "./filter-view-switcher.component.html",
  styleUrls: ["../generique-filters.component.scss"]
})
export class FilterViewSwitcherComponent {

  @Input()
  public links: Link[];
}
