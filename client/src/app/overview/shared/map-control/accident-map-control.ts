import { AccidentMapContent } from "../../map/contents/accidents/accident-map-content";
import { AtmosphericCondition } from "../../../common/enum/accident/atmospheric-condition";

export class AccidentMapControl {
  private accidentMap: AccidentMapContent;
  private weatherFilters: AtmosphericCondition[];

  constructor(accidentMap: AccidentMapContent) {
    this.accidentMap = accidentMap;
  }

  public setWeatherFilter(weatherFilters: AtmosphericCondition[]): void {
    this.weatherFilters = weatherFilters;
    this.accidentMap.setWeatherFilters(this.weatherFilters);
    this.accidentMap.reDraw();
  }

  public getWeatherFiltersList(): AtmosphericCondition[] {
    return this.weatherFilters;
  }
}
