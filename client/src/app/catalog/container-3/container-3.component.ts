import { Component, OnInit } from "@angular/core";
import { BlockContent } from "../../common/block-content";
import { Router, NavigationEnd } from "@angular/router";
import { AssetService } from "../../shared/asset.service";

/** Wordcloud and related tweets */
@Component({
  selector: "catalog-container-3",
  templateUrl: "./container-3.component.html",
  styleUrls: ["../catalog.component.scss"]
})
export class Container3Component {
  /**
   * Constructor with parameters
   * @param assets contains method to perform getter of assets
   */
  constructor(private assets: AssetService) {}

}
