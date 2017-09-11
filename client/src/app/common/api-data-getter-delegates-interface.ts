import { RequestForm } from "./request-form";

export class ApiDataGetterDelegateInterface {
  public requestFormGenerator: <T>(limit: number, offset: number, filter: T) => RequestForm;
  public filterSpliter: <T>(filter: T) => T[];
}
