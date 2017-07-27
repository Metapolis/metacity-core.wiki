import { HttpRequestService } from "../../../../shared/http-request.service";
import { RequestForm } from "../../../../common/request-form";

export class TweetsDataGetter {

  constructor(private httpRequestService: HttpRequestService) { }

  private getRequest(limit: number): RequestForm {
    const request: RequestForm = {
      path: "/api/tweets/",
      params: [
        {
          key: "limit",
          value: limit.toString()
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
    this.httpRequestService.getRequestData(this.getRequest(1))
      .then((answer) => {
        const discover = JSON.parse(answer);
        this.httpRequestService.getRequestData(this.getRequest(discover["total"]));
      });
    return;
  }
}
