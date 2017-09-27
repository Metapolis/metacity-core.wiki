import { Component, OnInit } from "@angular/core";

import { Dataset } from "../../common/dataset";
import { Card } from "../../common/card";
import { MOCK_TWEET_DATASET } from "../shared/mock-dashboard-datasets/mock-tweet-dataset";

/** Tweet Dashboard */
@Component({
  selector: "app-dbtweet",
  templateUrl: "./dbtweet.component.html",
  styleUrls: ["./dbtweet.component.scss", "../dashboard.component.scss"]
})
export class DbtweetComponent {
  /** dataset used for tweet based data analysis */
  private datasets;
  /** CSS theme */
  private theme;
  /** material card to preview the tweets */
  private card: Card;

  /** Default constructor */
  constructor() {
    this.datasets = MOCK_TWEET_DATASET;
    this.theme = "block_jdd_row_tweet";
    this.card = { title: "app.dbtweet.title", link: { src: "/overview/tweets/analyse", text: "app.dbtweet.link.text" } };
  }

}
