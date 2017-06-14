import { Component } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import { AssetService } from "../../shared/asset.service";
import { Link } from "../../common/link";

@Component({
  selector: "app-container-2",
  templateUrl: "./container-2.component.html",
  styleUrls: ["../home.component.scss"],
})
export class Container2Component {
  private thematicsLinks1: Link[] = [
    {src: "/", text: "home.container-2.category.accessibility"},
    {src: "/", text: "home.container-2.category.town-planning"},
    {src: "/", text: "home.container-2.category.territory"},
    {src: "/", text: "home.container-2.category.citizenship"},
    {src: "/", text: "home.container-2.category.economy"},
    {src: "/", text: "home.container-2.category.education-young"},
  ];
private thematicsLinks2: Link[] = [
    {src: "/", text: "home.container-2.category.environment"},
    {src: "/", text: "home.container-2.category.sports-leisure"},
    {src: "/", text: "home.container-2.category.health"},
    {src: "/", text: "home.container-2.category.security"},
    {src: "/", text: "home.container-2.category.mobility"},
    {src: "/", text: "home.container-2.category.culture-tourism"},
  ];
  constructor(private assets: AssetService, private translate: TranslateService) {}

}
