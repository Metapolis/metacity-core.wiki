import { HttpRequestService } from "../../../../shared/http-request.service";
import { RequestForm } from "../../../../common/request-form";
import { TweetModel } from "../../../common/tweets/tweet-model";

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

  public getRawData(): Promise<TweetModel[]> {
    return Promise.resolve(this.httpRequestService.getRequestData(this.getRequest(1))
      .then((answer) => {
        const discover = JSON.parse(answer);
        return this.httpRequestService.getRequestData(this.getRequest(discover["total"]))
          .then((answer1) => {
            const result = JSON.parse(answer1);
            return result["results"] as TweetModel[];
          });
      }));
  };
  // return response;
  // console.log(response);
  // return Promise.resolve(response);
}
