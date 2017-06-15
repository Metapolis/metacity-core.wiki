export class WeatherFiltersElement {
  public name: string;
  public code: number;
  public value: boolean;

  constructor (name: string, code: number, value: boolean) {
      this.name = name;
      this.code = code;
      this.value = value;
  }
}
