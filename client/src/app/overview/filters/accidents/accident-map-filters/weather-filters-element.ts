import { AtmosphericCondition } from "../../../../common/enum/accident/atmospheric-condition";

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
