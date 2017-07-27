import { HttpRequestService } from "../../../../shared/http-request.service";
import { RequestForm } from "../../../../common/request-form";

export class TweetsDataGetter {

  constructor(private httpRequestService: HttpRequestService) { }

  private getRequest(): RequestForm {
    const request: RequestForm = {
      path: "/api/tweets/",
      params: [
        {
          key: "limit",
          value: "5"
        },
        {
          key: "offset",
          value: "0"
        }
      ]
    };
    return request;
  }

  public getRawData(): string {
    console.log(this.httpRequestService.getRequestData(this.getRequest()));
    return;
  }
}
