import { Component } from "@angular/core";
import { Link } from "../common/link";

@Component({
  selector: "app-footer",
  templateUrl: "./footer.component.html",
  styleUrls: ["./footer.component.scss"]
})
export class FooterComponent {
  private footerlinks: Link[] = [
    new Link("contact", "Contact"),
    new Link("faq", "FAQ"),
    new Link("cgu", "CGU"),
    new Link("mentions-legales", "Mentions legales"),
  ];
}
