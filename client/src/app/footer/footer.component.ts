import { Component } from "@angular/core";
import { Link } from "../common/link";

/** App footer */
@Component({
  selector: "app-footer",
  templateUrl: "./footer.component.html",
  styleUrls: ["./footer.component.scss"]
})
export class FooterComponent {
  /** List of links in the footer */
  private footerlinks: Link[] = [
    new Link("contact", "Contact"),
    new Link("faq", "FAQ"),
    new Link("terms-of-sale", "Terms of sale"),
    new Link("terms-of-use", "Terms of use"),
  ];
}
