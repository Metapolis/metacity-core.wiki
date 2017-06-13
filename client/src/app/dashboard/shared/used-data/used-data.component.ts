import { Component, Input } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";

import { Dataset } from "../../../common/dataset";

@Component({
  selector: "app-used-data",
  templateUrl: "./used-data.component.html",
  styleUrls: ["./used-data.component.scss", "../../dashboard.component.scss"]
})
export class UsedDataComponent {

  @Input()
  public datasets: Dataset[];

  @Input()
  public theme: string;

  constructor(private translation: TranslateService) {
    this.theme = "block_jdd_row";
    this.datasets = [{ title: "", content: "" }];
  }

}
