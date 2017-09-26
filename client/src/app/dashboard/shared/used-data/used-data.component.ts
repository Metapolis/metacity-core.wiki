import { Component, Input } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import { Dataset } from "../../../common/dataset";

/** Dataset cards inside a grid */
@Component({
  selector: "app-used-data",
  templateUrl: "./used-data.component.html",
  styleUrls: ["./used-data.component.scss", "../../dashboard.component.scss"]
})
export class UsedDataComponent {

  /** list of datasets */
  @Input()
  public datasets: Dataset[];

  /** Css theme */
  @Input()
  public theme: string;

  /**
   * Constructor with parameters
   * @param translation translator service
   */
  constructor(private translate: TranslateService) {
    this.theme = "block_jdd_row";
    this.datasets = [{ title: "", content: "" }];
  }

}
