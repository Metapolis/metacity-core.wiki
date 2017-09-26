import { ChartsContentInterface } from "../../charts-content-interface";
import { TweetsDataGetter } from "../../../../shared/charts-utils/charts-data-getter/tweets-data-getter";

export class FeelingsPerDayDotCloud implements ChartsContentInterface {
  private dataGetter: TweetsDataGetter;

  constructor(dataGetter: TweetsDataGetter) {
    this.dataGetter = dataGetter;
  }

  public draw(): void { }

  public reDraw(): void { }
}
