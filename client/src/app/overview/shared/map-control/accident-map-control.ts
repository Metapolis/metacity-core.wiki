import { AccidentMapContent } from "../../map/contents/accidents/accident-map-content";

export class AccidentMapControl {
  private accidentMap: AccidentMapContent;
  private weatherFilters: number[];

  constructor(accidentMap: AccidentMapContent) {
    this.accidentMap = accidentMap;
  }

  public setWeatherFilter(weatherFilters: number[]) {
    this.weatherFilters = weatherFilters;
    this.accidentMap.setWeatherFilters(this.weatherFilters);
    this.accidentMap.reDraw();
  }
  
  public getWeatherFiltersList() {
    const list: number[] = [];
    for (const element in this.weatherFilters) {
      if (this.weatherFilters[element]["value"]) {
        list.push(<number>this.weatherFilters[element]["code"]);
      }
    }
    return list;
  }
}
