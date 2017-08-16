import { Component } from "@angular/core";
import { AssetService } from "../../shared/asset.service";
import { Link } from "../../common/link";

@Component({
  selector: "catalog-container-2",
  templateUrl: "./container-2.component.html",
  styleUrls: ["../catalog.component.scss"]
})
export class Container2Component {
  private thematiqueslinks1: Link[] = [
    new Link("#", "Accessibilité"),
    new Link("#", "Urbanisme"),
    new Link("#", "Territoire"),
    new Link("#", "Citoyenneté"),
    new Link("#", "Économie"),
    new Link("#", "Éducation & Jeunesse"),
  ];
  private thematiqueslinks2: Link[] = [
    new Link("#", "Environnement"),
    new Link("#", "Sports & Loisirs"),
    new Link("#", "Santé"),
    new Link("#", "Sécurité"),
    new Link("#", "Mobilité"),
    new Link("#", "Culture & Tourisme"),
  ];
  constructor(private assets: AssetService) { }

}
