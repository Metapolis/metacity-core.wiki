import { AtmosphericCondition } from "../../../../common/enum/accident/atmospheric-condition";

/**
 * Class to store informations about filters with html information, enum info and status
 * @param  {number}               htmlCode the code to be place on the html page
 * @param  {AtmosphericCondition} code     the enum value
 * @param  {boolean}              value    the status of the filter true : activate, false not
 */
export class WeatherFiltersElement {
  public htmlCode: number;
  public code: AtmosphericCondition;
  public value: boolean;

  constructor(htmlCode: number, code: AtmosphericCondition, value: boolean) {
    this.htmlCode = htmlCode;
    this.code = code;
    this.value = value;
  }
}
