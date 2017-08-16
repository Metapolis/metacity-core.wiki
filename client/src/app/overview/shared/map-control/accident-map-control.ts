import { AccidentMapContent } from "../../map/contents/accidents/accident-map-content";
import { AtmosphericCondition } from "../../../common/enum/accident/atmospheric-condition";

/**
 * Take a map and control it. It's the API for the filter mainly
 */
export class AccidentMapControl {

  /**
   * Reference on map controlled
   */
  private accidentMap: AccidentMapContent;

  /**
   * Map weather filters
   */
  private weatherFilters: AtmosphericCondition[];

  /**
   * Constructor
   *
   * @param  {AccidentMapContent} accidentMap The map on which we apply the control
   */
  constructor(accidentMap: AccidentMapContent) {
    this.accidentMap = accidentMap;
  }

  /**
   * Take the new weather filters as input and redraw the map accordingly
   * @param {AtmosphericCondition[]} weatherFilters list only the filter which should be activated
   */
  public setWeatherFilter(weatherFilters: AtmosphericCondition[]): void {
    this.weatherFilters = weatherFilters;
    this.accidentMap.setWeatherFilters(this.weatherFilters);
    this.accidentMap.reDraw();
  }
}
