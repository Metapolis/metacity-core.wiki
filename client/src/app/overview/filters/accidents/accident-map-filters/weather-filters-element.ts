import { AtmosphericCondition } from "../../../../common/enum/accident/atmospheric-condition";

/**
 * Class to store information about filters with html information, enum info and status

 */
export class WeatherFiltersElement {

  /**
   * Weather filter's html code
   */
  public htmlCode: number;

  /**
   * Weather filter's code of AtmosphericCondition (reference enum)
   */
  public code: AtmosphericCondition;

  /**
   * True means this filter is enabled
   */
  public value: boolean;

  /**
   * Constructor
   *
   * @param  {number}               htmlCode the code to be place on the html page
   * @param  {AtmosphericCondition} code     the enum value
   * @param  {boolean}              value    the status of the filter true : activate, false not
   */
  constructor(htmlCode: number, code: AtmosphericCondition, value: boolean) {
    this.htmlCode = htmlCode;
    this.code = code;
    this.value = value;
  }
}
