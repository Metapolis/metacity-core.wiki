import { RequestForm } from "./request-form";
import { HttpRequestService } from "../shared/http-request.service";
import { ConfigurationService } from "../shared/configuration.service";

export class ApiDataGetterDelegateInterface {
  public requestFormGenerator: <T>(limit: number, offset: number, filter: T) => RequestForm;
  public filterSpliter: <T>(filter: T) => T[];
  public httpRequestService: HttpRequestService;
  public subRequestLimit: number;
  public elasticLimit: number;
}
