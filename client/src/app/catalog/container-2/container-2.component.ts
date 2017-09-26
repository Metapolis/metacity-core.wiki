import { Component } from "@angular/core";
import { AssetService } from "../../shared/asset.service";
import { Link } from "../../common/link";

/** Catalog filter of datasets and analysis */
@Component({
  selector: "catalog-container-2",
  templateUrl: "./container-2.component.html",
  styleUrls: ["../catalog.component.scss"]
})
export class Container2Component {
  /** links of available datasets and analysis */
  private thematiqueslinks1: Link[] = [
    new Link("#", "Accessibilité"),
    new Link("#", "Urbanisme"),
    new Link("#", "Territoire"),
    new Link("#", "Citoyenneté"),
    new Link("#", "Économie"),
    new Link("#", "Éducation & Jeunesse"),
  ];
  /** links of available datasets and analysis */
  private thematiqueslinks2: Link[] = [
    new Link("#", "Environnement"),
    new Link("#", "Sports & Loisirs"),
    new Link("#", "Santé"),
    new Link("#", "Sécurité"),
    new Link("#", "Mobilité"),
    new Link("#", "Culture & Tourisme"),
  ];
  /**
   * Constructor with parameters
   * @param assets contains method to perform getter of assets
   */
  constructor(private assets: AssetService) { }

}
